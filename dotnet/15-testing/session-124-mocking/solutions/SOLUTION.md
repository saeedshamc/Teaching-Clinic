# پاسخ تمرین‌های جلسه ۱۲۴

1. Fake objects با controlled behavior برای isolated testing
2. Mock = verify interactions؛ Stub = return data؛ Fake = working impl
3. Setup = define behavior؛ Verify = check method was called
4. `new Mock<IEmailService>()` + `.Setup(...)` + `.Object`
5. `mock.Verify(m => m.Method(...), Times.Once)`
6. `mock.SetupSequence(m => m.GetId()).Returns(1).Returns(2).Returns(3)`
