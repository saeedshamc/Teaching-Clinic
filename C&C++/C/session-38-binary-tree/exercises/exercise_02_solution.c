/*
 * راه‌حل تمرین ۲ — ارتفاع درخت (تعداد یال از ریشه تا عمیق‌ترین برگ)
 */
#include <stdio.h>
#include <stdlib.h>

struct Node {
    int value;
    struct Node *left;
    struct Node *right;
};

static struct Node *make_node(int value) {
    struct Node *node = malloc(sizeof *node);
    if (node != NULL) {
        node->value = value;
        node->left = NULL;
        node->right = NULL;
    }
    return node;
}

static int max_int(int a, int b) {
    return a > b ? a : b;
}

static int height(const struct Node *root) {
    if (root == NULL) {
        return -1;              /* درخت خالی: -1، برگ تنها: 0 */
    }
    return 1 + max_int(height(root->left), height(root->right));
}

int main(void) {
    struct Node *root = make_node(1);
    root->left = make_node(2);
    root->right = make_node(3);
    root->left->left = make_node(4);
    root->left->left->right = make_node(5);

    printf("ارتفاع: %d\n", height(root));
    return 0;
}
