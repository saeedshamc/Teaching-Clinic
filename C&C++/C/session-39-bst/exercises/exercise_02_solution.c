/*
 * راه‌حل تمرین ۲ — مجموع کلیدهای BST
 */
#include <stdio.h>
#include <stdlib.h>

struct Node {
    int value;
    struct Node *left;
    struct Node *right;
};

static struct Node *insert(struct Node *root, int value) {
    if (root == NULL) {
        struct Node *node = malloc(sizeof *node);
        if (node == NULL) {
            return NULL;
        }
        node->value = value;
        node->left = NULL;
        node->right = NULL;
        return node;
    }
    if (value < root->value) {
        root->left = insert(root->left, value);
    } else {
        root->right = insert(root->right, value);
    }
    return root;
}

static long sum_tree(const struct Node *root) {
    if (root == NULL) {
        return 0;
    }
    return root->value + sum_tree(root->left) + sum_tree(root->right);
}

int main(void) {
    int values[7] = {50, 30, 70, 20, 40, 60, 80};
    struct Node *root = NULL;

    for (int i = 0; i < 7; i++) {
        root = insert(root, values[i]);
    }
    printf("مجموع گره‌ها: %ld\n", sum_tree(root));
    return 0;
}
