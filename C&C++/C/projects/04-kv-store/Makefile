CC      ?= gcc
CFLAGS  ?= -std=c17 -Wall -Wextra -Wpedantic -O2 -Iinclude
CPPFLAGS ?= -D_POSIX_C_SOURCE=200809L
LDFLAGS ?=

BIN := kv_store
SRC := $(wildcard src/*.c)
OBJ := $(SRC:.c=.o)

all: $(BIN)

$(BIN): $(OBJ)
	$(CC) $(CFLAGS) -o $@ $(OBJ) $(LDFLAGS)

src/%.o: src/%.c
	$(CC) $(CFLAGS) $(CPPFLAGS) -c -o $@ $<

run: $(BIN)
	rm -f store.kv && ./$(BIN)

clean:
	rm -f $(OBJ) $(BIN) store.kv store.kv.tmp

.PHONY: all run clean
