# پاسخ تمرین‌های جلسه ۹۴

1. `//` = absolute از root؛ بدون آن = relative push
2. ثبت route برای صفحات غیر ShellContent (detail pages)
3. `[QueryProperty(nameof(Id), "id")]` — auto-map از query string
4. CollectionView → GoToAsync("Detail?id=X") → Detail page
5. `<ShellContent Shell.PresentationMode="Modal"/>` یا GoToAsync
6. `OnBackButtonPressed` override + custom logic
