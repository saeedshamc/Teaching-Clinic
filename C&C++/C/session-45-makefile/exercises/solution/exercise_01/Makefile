# Makefile تمرین ۱ — all / run / clean
CC      = gcc
CFLAGS  = -std=c17 -Wall -Wextra -Wpedantic
TARGET  = program

all: $(TARGET)

$(TARGET): program.c
	$(CC) $(CFLAGS) program.c -o $(TARGET)

run: $(TARGET)
	./$(TARGET)

clean:
	rm -f $(TARGET)

.PHONY: all run clean
