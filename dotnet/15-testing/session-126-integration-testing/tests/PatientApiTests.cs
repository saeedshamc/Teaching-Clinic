using System.Net;
using System.Net.Http.Json;
using Microsoft.AspNetCore.Mvc.Testing;
using PatientApi126.Models;
using Xunit;

namespace PatientApi126.Tests;

public class PatientApiTests : IClassFixture<WebApplicationFactory<Program>>
{
    private readonly HttpClient _client;

    public PatientApiTests(WebApplicationFactory<Program> factory)
    {
        _client = factory.CreateClient();
    }

    [Fact]
    public async Task GetPatients_ReturnsAllPatients()
    {
        var response = await _client.GetAsync("/api/patients");
        response.EnsureSuccessStatusCode();

        var patients = await response.Content.ReadFromJsonAsync<List<Patient>>();
        Assert.NotNull(patients);
        Assert.True(patients.Count >= 2);
    }

    [Fact]
    public async Task GetPatientById_ExistingId_ReturnsPatient()
    {
        var response = await _client.GetAsync("/api/patients/1");
        response.EnsureSuccessStatusCode();

        var patient = await response.Content.ReadFromJsonAsync<Patient>();
        Assert.NotNull(patient);
        Assert.Equal(1, patient.Id);
    }

    [Fact]
    public async Task GetPatientById_NonExistingId_ReturnsNotFound()
    {
        var response = await _client.GetAsync("/api/patients/999");
        Assert.Equal(HttpStatusCode.NotFound, response.StatusCode);
    }

    [Fact]
    public async Task CreatePatient_ValidData_ReturnsCreated()
    {
        var newPatient = new Patient { Name = "Reza", Age = 40 };

        var response = await _client.PostAsJsonAsync("/api/patients", newPatient);

        Assert.Equal(HttpStatusCode.Created, response.StatusCode);
        var created = await response.Content.ReadFromJsonAsync<Patient>();
        Assert.NotNull(created);
        Assert.Equal("Reza", created.Name);
        Assert.True(created.Id > 0);
    }

    [Fact]
    public async Task HealthEndpoint_ReturnsOk()
    {
        var response = await _client.GetAsync("/");
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
    }
}
