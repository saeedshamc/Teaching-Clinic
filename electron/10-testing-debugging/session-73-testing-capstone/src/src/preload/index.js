const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("api", {
  expenses: {
    add: (amount, category, description) =>
      ipcRenderer.invoke("expenses:add", { amount, category, description }),
    list: (filter) => ipcRenderer.invoke("expenses:list", filter || {}),
    delete: (id) => ipcRenderer.invoke("expenses:delete", id),
    total: (filter) => ipcRenderer.invoke("expenses:total", filter || {}),
    byCategory: (filter) => ipcRenderer.invoke("expenses:byCategory", filter || {}),
    monthlySummary: (year, month) =>
      ipcRenderer.invoke("expenses:monthlySummary", { year, month }),
    categories: () => ipcRenderer.invoke("expenses:categories"),
  },
});
