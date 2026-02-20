const GITHUB_RAW = 'https://raw.githubusercontent.com';

export const SKILLS_REPO =
  process.env.NEXT_PUBLIC_SKILLS_REPO || 'Axxr/skills-hub';

export const SKILLS_REPO_URL = `https://github.com/${SKILLS_REPO}`;

export interface SkillMetadata {
  id: string;
  name: string;
  version: string;
  author?: string;
  category: string;
  subcategory?: string;
  tags: string[];
  description: string;
  difficulty?: string;
  license?: string;
  platforms?: string[] | { [key: string]: { enabled: boolean } };
  dependencies?: string[];
  downloads?: number;
  rating?: number;
  lastUpdated?: string;
}

export interface Manifest {
  version: string;
  generated: string;
  repository: string;
  count: number;
  skills: SkillMetadata[];
}

export const FALLBACK_SKILLS: SkillMetadata[] = [
  {
    id: 'android-kmp-banking',
    name: 'Android KMP Banking',
    description:
      'Arquitectura completa para aplicaciones bancarias usando Kotlin Multiplatform sin UI compartida. Incluye Clean Architecture, MVVM y patrones de seguridad.',
    category: 'mobile',
    tags: ['kotlin', 'kmp', 'android', 'banking', 'clean-architecture'],
    version: '2.1.0',
    downloads: 142,
    rating: 5,
  },
  {
    id: 'kotlin-backend-ktor',
    name: 'Kotlin Backend con Ktor',
    description:
      'Arquitectura backend moderna usando Ktor framework con dependency injection, estrategias de testing y patrones de diseño API.',
    category: 'backend',
    tags: ['kotlin', 'ktor', 'backend', 'api'],
    version: '1.5.0',
    downloads: 98,
    rating: 4.8,
  },
  {
    id: 'react-nextjs-modern',
    name: 'React + Next.js Modern Stack',
    description:
      'Setup de Next.js 14 listo para producción con TypeScript, TailwindCSS y mejores prácticas de performance y SEO.',
    category: 'frontend',
    tags: ['react', 'nextjs', 'typescript', 'tailwind'],
    version: '3.0.0',
    downloads: 256,
    rating: 4.9,
  },
  {
    id: 'jetpack-compose-ui',
    name: 'Jetpack Compose UI Patterns',
    description:
      'Componentes y patrones UI reutilizables para Jetpack Compose incluyendo animaciones, theming y layouts complejos.',
    category: 'mobile',
    tags: ['android', 'compose', 'ui', 'kotlin'],
    version: '2.0.5',
    downloads: 187,
    rating: 4.7,
  },
  {
    id: 'clean-architecture-guide',
    name: 'Clean Architecture Blueprint',
    description:
      'Guía completa para implementar Clean Architecture con ejemplos prácticos en múltiples lenguajes y frameworks.',
    category: 'architecture',
    tags: ['architecture', 'clean-code', 'design-patterns'],
    version: '1.8.2',
    downloads: 423,
    rating: 5,
  },
  {
    id: 'security-banking-apps',
    name: 'Banking App Security',
    description:
      'Mejores prácticas de seguridad para aplicaciones financieras incluyendo encryption, authentication y patrones de storage seguro.',
    category: 'mobile',
    tags: ['security', 'banking', 'encryption', 'auth'],
    version: '2.3.1',
    downloads: 215,
    rating: 4.9,
  },
];

export const FALLBACK_SKILL_DETAIL: SkillMetadata = {
  id: 'android-kmp-banking',
  name: 'Android KMP Banking Architecture',
  description:
    'Arquitectura completa para aplicaciones bancarias usando Kotlin Multiplatform sin UI compartida.',
  category: 'mobile',
  subcategory: 'kmp',
  tags: ['kotlin', 'kmp', 'android', 'banking', 'clean-architecture', 'jetpack-compose'],
  version: '2.1.0',
  author: 'Fabio',
  downloads: 142,
  rating: 5,
  lastUpdated: '2025-02-17',
  license: 'MIT',
  platforms: ['claude', 'cursor', 'openai', 'windsurf'],
  dependencies: ['kotlin-best-practices@1.0.0', 'security-patterns@2.0.0'],
};

export const FALLBACK_README = `# Android KMP Banking Architecture

## Description

This skill provides a comprehensive architecture for building banking applications using **Kotlin Multiplatform (KMP)** without sharing UI code between platforms.

It emphasizes:
- **Clean Architecture** principles
- **MVVM** pattern for UI layer
- **Security-first** approach for financial data
- **Dependency Injection** with Hilt
- **Comprehensive testing** strategies

## When to Use This Skill

Use this skill when you're building:
- Banking or financial applications
- KMP projects where iOS and Android have different UI requirements
- Apps requiring high security standards
- Projects following Clean Architecture

## Project Structure

\`\`\`
project/
├── shared/                      # Shared KMP module
│   ├── domain/                  # Business logic
│   │   ├── models/
│   │   ├── usecases/
│   │   └── repositories/
│   ├── data/                    # Data layer
│   │   ├── repositories/
│   │   ├── datasources/
│   │   └── mappers/
│   └── di/                      # DI for shared code
│
├── androidApp/                  # Android-specific
│   ├── ui/                      # Jetpack Compose UI
│   │   ├── screens/
│   │   ├── components/
│   │   └── theme/
│   ├── viewmodels/
│   └── di/
│
└── iosApp/                      # iOS-specific
    └── UI/                      # SwiftUI
\`\`\`

## Key Dependencies

\`\`\`kotlin
// Shared Module
implementation("io.ktor:ktor-client-core:2.3.0")
implementation("org.jetbrains.kotlinx:kotlinx-serialization-json:1.6.0")
implementation("org.jetbrains.kotlinx:kotlinx-coroutines-core:1.7.3")

// Android App
implementation("androidx.compose.ui:ui:1.5.4")
implementation("com.google.dagger:hilt-android:2.48")
implementation("androidx.lifecycle:lifecycle-viewmodel-compose:2.6.2")
\`\`\`

## Security Best Practices

### 1. Never Share ViewModels

ViewModels should be platform-specific to avoid leaking Android/iOS lifecycle concerns.

\`\`\`kotlin
// Avoid expect/actual for ViewModels
// Android: Android ViewModel with Compose state
// iOS: ObservableObject with @Published properties
\`\`\`

### 2. Encrypt Sensitive Data

Always encrypt user credentials and financial data in local storage.

\`\`\`kotlin
// Use EncryptedSharedPreferences on Android
// Use Keychain on iOS
\`\`\`

### 3. Certificate Pinning

Implement certificate pinning for API calls to prevent MITM attacks.

## Example: Transfer Use Case

\`\`\`kotlin
// shared/domain/usecases/TransferUseCase.kt
class TransferUseCase(
    private val repository: TransferRepository,
    private val validator: TransferValidator
) {
    suspend operator fun invoke(
        fromAccount: String,
        toAccount: String,
        amount: Double
    ): Result<Transfer> {
        validator.validate(fromAccount, toAccount, amount)
            .onFailure { return Result.failure(it) }

        return repository.executeTransfer(fromAccount, toAccount, amount)
    }
}
\`\`\`

## Anti-Patterns to Avoid

1. **Don't use expect/actual for UI components** - Keep UI completely separate
2. **Don't share UI state** - Each platform manages its own state
3. **Don't skip input validation** - Always validate on client and server
4. **Don't store sensitive data unencrypted**

## Testing Strategy

- **Unit tests** for domain layer (shared)
- **Integration tests** for repositories (shared)
- **UI tests** for each platform separately

## Additional Resources

- [Kotlin Multiplatform Docs](https://kotlinlang.org/docs/multiplatform.html)
- [Clean Architecture by Uncle Bob](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)
`;

export async function fetchManifest(): Promise<Manifest | null> {
  try {
    const url = `${GITHUB_RAW}/${SKILLS_REPO}/main/manifest.json`;
    const res = await fetch(url);
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

export async function fetchSkillReadme(skillId: string): Promise<string | null> {
  try {
    const url = `${GITHUB_RAW}/${SKILLS_REPO}/main/skills/${skillId}/README.md`;
    const res = await fetch(url);
    if (!res.ok) return null;
    return res.text();
  } catch {
    return null;
  }
}

export function getPlatformList(
  platforms: SkillMetadata['platforms']
): string[] {
  if (!platforms) return [];
  if (Array.isArray(platforms)) return platforms;
  return Object.entries(platforms)
    .filter(([, v]) => v.enabled)
    .map(([k]) => k);
}
