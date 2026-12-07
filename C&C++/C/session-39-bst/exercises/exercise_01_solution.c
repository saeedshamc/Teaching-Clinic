/*
 * راه‌حل تمرین ۱ — درج ۹ عدد در BST و پیمایش inorder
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
    } else if (value > root->value) {
        root->right = insert(root->right, value);
    }
    return root;
}

static void inorder(const struct Node *root) {
    if (root == NULL) {
        return;
    }
    inorder(root->left);
    printf("%d ", root->value);
    inorder(root->right);
}

int main(void) {
    int values[9] = {50, 30, 70, 20, 40, 60, 80, 35, 45};
    struct Node *root = NULL;

    for (int i = 0; i < 9; i++) {
        root = insert(root, values[i]);
    }
    printf("inorder: ");
    inorder(root);
    printf("\n");
    return 0;
}
