# Makefile تمرین ۲ — پروژهٔ دو فایلی با CFLAGS
CC      = gcc
CFLAGS  = -std=c17 -Wall -Wextra -Wpedantic -g
TARGET  = app
OBJS    = main.o utils.o

all: $(TARGET)

$(TARGET): $(OBJS)
	$(CC) $(CFLAGS) $(OBJS) -o $(TARGET)

main.o: main.c utils.h
	$(CC) $(CFLAGS) -c main.c

utils.o: utils.c utils.h
	$(CC) $(CFLAGS) -c utils.c

run: $(TARGET)
	./$(TARGET)

clean:
	rm -f $(TARGET) $(OBJS)

.PHONY: all run clean
