// Command-line sidecar written in Go.
// Protocol: NDJSON on stdin/stdout. Each request: {"id":N,"op":"...",...}
// Response: {"id":N,"ok":true,...} or {"id":N,"ok":false,"error":"..."}
package main

import (
	"bufio"
	"encoding/json"
	"fmt"
	"math"
	"os"
	"runtime"
)

type Request struct {
	ID  int             `json:"id"`
	Op  string          `json:"op"`
	Value float64       `json:"value"`
	Values []float64    `json:"values"`
}

type Response struct {
	ID    int         `json:"id"`
	OK    bool        `json:"ok"`
	Error string      `json:"error,omitempty"`
	Data  interface{} `json:"data,omitempty"`
}

func respond(id int, ok bool, data interface{}, err error) {
	r := Response{ID: id, OK: ok, Data: data}
	if err != nil {
		r.Error = err.Error()
	}
	b, _ := json.Marshal(r)
	fmt.Println(string(b))
}

func handle(req Request) (interface{}, error) {
	switch req.Op {
	case "echo":
		return map[string]interface{}{"echo": req.Value, "op": req.Op}, nil

	case "stats":
		if len(req.Values) == 0 {
			return nil, fmt.Errorf("stats requires non-empty 'values'")
		}
		var sum, sumSq float64
		min, max := req.Values[0], req.Values[0]
		for _, v := range req.Values {
			sum += v
			sumSq += v * v
			if v < min { min = v }
			if v > max { max = v }
		}
		n := float64(len(req.Values))
		mean := sum / n
		variance := sumSq/n - mean*mean
		if variance < 0 { variance = 0 }
		return map[string]interface{}{
			"count": n, "sum": sum, "mean": mean,
			"min": min, "max": max, "stdev": math.Sqrt(variance),
		}, nil

	case "serial-list":
		// Placeholder: in a real app you would enumerate ports.
		// On Linux this needs libudev; on Windows/macOS SetupAPI/IOKit.
		return map[string]interface{}{
			"note": "enumerate ports here via go.bug.st/serial or syscall",
			"platform": runtime.GOOS,
		}, nil

	default:
		return nil, fmt.Errorf("unknown op: %s", req.Op)
	}
}

func main() {
	scanner := bufio.NewScanner(os.Stdin)
	// Allow large lines (file contents etc.)
	scanner.Buffer(make([]byte, 0, 64*1024), 16*1024*1024)
	enc := json.NewEncoder(os.Stdout)

	for scanner.Scan() {
		line := scanner.Bytes()
		if len(line) == 0 {
			continue
		}
		var req Request
		if err := json.Unmarshal(line, &req); err != nil {
			enc.Encode(Response{ID: 0, OK: false, Error: "invalid JSON: " + err.Error()})
			continue
		}
		data, err := handle(req)
		if err != nil {
			respond(req.ID, false, nil, err)
			continue
		}
		respond(req.ID, true, data, nil)
	}
	if err := scanner.Err(); err != nil {
		fmt.Fprintf(os.Stderr, "scanner error: %v\n", err)
	}
}
