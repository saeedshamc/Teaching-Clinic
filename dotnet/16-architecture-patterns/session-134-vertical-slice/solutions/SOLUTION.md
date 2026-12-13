# پاسخ تمرین‌های جلسه ۱۳۴

1. Feature-based organization — each feature is self-contained slice
2. Features = vertical slices؛ Layers = horizontal layers
3. Independent features, easy to find code, minimal coupling
4. `Features/Patients/Commands/CreatePatient.cs` + `Queries/GetPatients.cs`
5. `Features/Appointments/Commands/CreateAppointment.cs` + `Queries/GetAppointments.cs`
6. `Features/Shared/` or `Common/` folder for shared services
