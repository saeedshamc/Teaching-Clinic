# پاسخ‌ها

## آسان
1. در test موجود: `expect(fn).toHaveBeenCalledWith("b")` — قبلاً داشتیم.
2. ```js
   const spy = jest.spyOn(console, 'log').mockImplementation(()=>{});
   console.log('test');
   expect(spy).toHaveBeenCalledWith('test');
   spy.mockRestore();
   ```

## متوسط
3. ```js
   jest.mock('child_process', () => ({ exec: jest.fn((cmd,cb)=>cb(null,'output','')) }));
   ```
4. ```js
   jest.useFakeTimers();
   const promise = retry(fn, 3);
   await jest.advanceTimersByTimeAsync(1000);
   await jest.advanceTimersByTimeAsync(2000);
   await expect(promise).resolves.toBe(...);
   ```

## سخت
5. ```js
   // __mocks__/electron-store.js
   module.exports = jest.fn(() => ({ get: jest.fn(), set: jest.fn(), has: jest.fn() }));
   ```
6. `expect(report).toMatchSnapshot()` — snapshot در `__snapshots__/` ذخیره می‌شود.
