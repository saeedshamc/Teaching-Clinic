using System.Collections.ObjectModel;
using CommunityToolkit.Mvvm.ComponentModel;
using CommunityToolkit.Mvvm.Input;
using ClinicDesktop148.Models;

namespace ClinicDesktop148;

public partial class MainViewModel : ObservableObject
{
    private readonly List<Patient> _all = new()
    {
        new() { Id = 1, Name = "Ali Rezaei", Age = 34, Phone = "09120000001", Diagnosis = "Checkup" },
        new() { Id = 2, Name = "Sara Ahmadi", Age = 28, Phone = "09120000002", Diagnosis = "Flu" },
        new() { Id = 3, Name = "Mohammad Karimi", Age = 45, Phone = "09120000003", Diagnosis = "Diabetes follow-up" },
    };

    private int _nextId = 4;

    public ObservableCollection<Patient> Patients { get; } = new();

    [ObservableProperty]
    private string _name = string.Empty;

    [ObservableProperty]
    private string _age = string.Empty;

    [ObservableProperty]
    private string _phone = string.Empty;

    [ObservableProperty]
    private string _diagnosis = string.Empty;

    [ObservableProperty]
    private string _status = string.Empty;

    public MainViewModel()
    {
        foreach (var p in _all) Patients.Add(p);
    }

    [RelayCommand]
    private void AddPatient()
    {
        if (string.IsNullOrWhiteSpace(Name) || !int.TryParse(Age, out var age) || age <= 0)
        {
            Status = "Name and valid age are required.";
            return;
        }

        Patients.Add(new Patient
        {
            Id = _nextId++,
            Name = Name.Trim(),
            Age = age,
            Phone = Phone.Trim(),
            Diagnosis = Diagnosis.Trim(),
        });

        Name = Age = Phone = Diagnosis = string.Empty;
        Status = "Patient added.";
    }

    [RelayCommand]
    private void RemovePatient(Patient? patient)
    {
        if (patient is null) return;
        Patients.Remove(patient);
        _all.Remove(patient);
        Status = $"Removed {patient.Name}.";
    }
}
