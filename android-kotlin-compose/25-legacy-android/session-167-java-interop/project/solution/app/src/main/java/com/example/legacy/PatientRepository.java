package com.example.legacy;

import java.util.Arrays;
import java.util.List;

// Legacy Java class — simulates code from an old library
public class PatientRepository {
    private final List<String> patients = Arrays.asList("Ali", "Maryam", "Hossein");

    public List<String> getPatients() {
        return patients;
    }

    // Java getter/setter style — Kotlin sees these as properties
    private String clinicName = "City Clinic";
    public String getClinicName() { return clinicName; }
    public void setClinicName(String name) { this.clinicName = name; }

    // Static method
    public static String formatPatient(String name, int age) {
        return name + " (" + age + ")";
    }
}
