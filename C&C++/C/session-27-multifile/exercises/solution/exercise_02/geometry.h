/* geometry.h — تعریف Point و اعلان تابع فاصله */
#ifndef GEOMETRY_H
#define GEOMETRY_H

struct Point {
    double x;
    double y;
};

double distance_between(struct Point a, struct Point b);

#endif /* GEOMETRY_H */
