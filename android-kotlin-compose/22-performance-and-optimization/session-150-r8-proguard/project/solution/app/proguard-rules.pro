# Keep rules for libraries that use reflection
-keep class com.example.template.PatientModel { *; }
-keepclassmembers class com.example.template.PatientModel { *; }

# kotlinx.serialization generated serializers
-keepattributes *Annotation*, Signature, InnerClasses, EnclosingMethod
-dontnote kotlinx.serialization.**

# R8 full mode optimizations
-allowaccessmodification
-repackageclasses ''

# Keep enum values (used by name in serialization)
-keepclassmembers enum * {
    public static **[] values();
    public static ** valueOf(java.lang.String);
}
