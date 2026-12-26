from functools import lru_cache

class TrieNode:
    __slots__=('children','is_end')
    def __init__(self):
        self.children={};self.is_end=False

class Trie:
    def __init__(self): self.root=TrieNode()
    def insert(self,word):
        node=self.root
        for ch in word:
            if ch not in node.children: node.children[ch]=TrieNode()
            node=node.children[ch]
        node.is_end=True
    def _find(self,s):
        node=self.root
        for ch in s:
            if ch not in node.children: return None
            node=node.children[ch]
        return node
    def search(self,word):
        n=self._find(word);return n is not None and n.is_end
    def starts_with(self,prefix): return self._find(prefix) is not None
    def get_words_with_prefix(self,prefix):
        node=self._find(prefix)
        if not node: return []
        res=[]
        def dfs(n,path):
            if n.is_end: res.append(path)
            for ch,c in n.children.items(): dfs(c,path+ch)
        dfs(node,prefix)
        return res
    def count_words_with_prefix(self,prefix):
        node=self._find(prefix)
        if not node: return 0
        count=[0]
        def dfs(n):
            if n.is_end: count[0]+=1
            for c in n.children.values(): dfs(c)
        dfs(node)
        return count[0]

def word_break(s,word_dict):
    trie=Trie()
    for w in word_dict: trie.insert(w)
    @lru_cache(maxsize=None)
    def can(i):
        if i==len(s): return True
        node=trie.root
        for j in range(i,len(s)):
            ch=s[j]
            if ch not in node.children: break
            node=node.children[ch]
            if node.is_end and can(j+1): return True
        return False
    return can(0)
