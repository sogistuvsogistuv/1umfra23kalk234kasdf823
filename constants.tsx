import { StepType, AgendaItem, GoldenPrompt } from './types';
import { 
  Users, 
  Server, 
  Settings, 
  Sparkles, 
  Code, 
  AlertTriangle, 
  Flag,
  SplitSquareHorizontal
} from 'lucide-react';

export const WORKSHOP_AGENDA: AgendaItem[] = [
  {
    id: 'intro',
    title: 'Intro & Status Quo',
    durationMin: 10,
    type: StepType.INTRO,
    icon: Users
  },
  {
    id: 'infra',
    title: 'Infrastruktur & Azure',
    durationMin: 10,
    type: StepType.INFRA,
    icon: Server
  },
  {
    id: 'tooling',
    title: 'Tooling Vergleich',
    durationMin: 15,
    type: StepType.TOOLING_COMPARE,
    icon: SplitSquareHorizontal
  },
  {
    id: 'config',
    title: 'Tooling Setup',
    durationMin: 15,
    type: StepType.CONFIG,
    icon: Settings
  },
  {
    id: 'prompts',
    title: 'Golden Prompts',
    durationMin: 10,
    type: StepType.PROMPTS,
    icon: Sparkles
  },
  {
    id: 'live',
    title: 'Live Coding Session',
    durationMin: 25,
    type: StepType.LIVE_CODING,
    icon: Code
  },
  {
    id: 'limits',
    title: 'Grenzen & Halluzinationen',
    durationMin: 10,
    type: StepType.LIMITS,
    icon: AlertTriangle
  },
  {
    id: 'wrapup',
    title: 'Next Steps & Diskurs',
    durationMin: 10,
    type: StepType.WRAPUP,
    icon: Flag
  }
];

export const GOLDEN_PROMPTS: GoldenPrompt[] = [
  {
    id: 'system',
    title: 'Basis-Kontext (System Prompt)',
    description: 'Für Continue.dev oder IntelliJ AI Settings. Spart Tipparbeit.',
    tags: ['Setup', 'General'],
    prompt: `Du bist ein erfahrener Senior Software Engineer spezialisiert auf Kotlin, Spring Boot 3 und Microservices.
Du schreibst sauberen, idiomatischen Kotlin-Code.
Für Tests verwendest du ausschließlich JUnit 5, Mockk für Mocking und AssertJ für Assertions.
Du bevorzugst lesbare Testnamen (gerne mit Backticks in Kotlin z.B. \`should return value when called\`).`
  },
  {
    id: 'unit-test',
    title: 'Unit Tests für Services',
    description: 'Erzeugt robuste Tests mit Mocking für Business Logic.',
    tags: ['Kotlin', 'JUnit5', 'Mockk'],
    prompt: `Ich möchte Unit Tests für die folgende Service-Klasse erstellen.
Bitte erstelle eine Testklasse mit JUnit 5 und nutze Mockk (every { ... } returns ...), um die Abhängigkeiten zu mocken.

Anforderungen:
1. Erstelle einen Test für den Happy Path (Erfolgsfall).
2. Erstelle Tests für Fehlerfälle (z.B. wenn das Repository null zurückgibt oder eine Exception wirft).
3. Nutze AssertJ (assertThat(...)), um die Ergebnisse zu prüfen.
4. Nutze Kotlin Backtick-Syntax für aussagekräftige Methodennamen (z.B. \`should throw exception when user not found\`).

Hier ist der Code:
[Code einfügen]`
  },
  {
    id: 'controller-test',
    title: 'Controller Tests (@WebMvcTest)',
    description: 'Slice Tests für Spring Boot Controller.',
    tags: ['Spring Boot', 'Integration'],
    prompt: `Bitte erstelle einen Integration-Slice-Test für diesen Spring Boot Controller mittels @WebMvcTest.

Anforderungen:
1. Mocke den zugrundeliegenden Service mit @MockkBean.
2. Nutze MockMvc, um GET/POST Requests zu simulieren.
3. Prüfe, ob der HTTP Status korrekt ist (200 OK, 404 Not Found, 400 Bad Request).
4. Prüfe den JSON-Response-Body (z.B. mittels jsonPath).
5. Stelle sicher, dass auch die Validierung (@Valid) getestet wird.

Hier ist der Controller-Code:
[Code einfügen]`
  },
  {
    id: 'refactor',
    title: 'Code Erklärung & Refactoring',
    description: 'Legacy Code verstehen und verbessern.',
    tags: ['Refactoring', 'Legacy'],
    prompt: `Reviewe den folgenden Test-Code.
1. Ist er idiomatisch für Kotlin geschrieben?
2. Werden die Assertions klar verständlich durchgeführt?
3. Schlage eine refactorierte Version vor, die Mockk und AssertJ nutzt und die Lesbarkeit verbessert, ohne die Testlogik zu verändern.`
  }
];

export const CONFIG_JSON_TEMPLATE = `{
  "models": [
    {
      "title": "TEAM Azure GPT-4",
      "provider": "openai",
      "model": "gpt-4",
      "apiBase": "http://litellm-proxy.internal:4000",
      "apiKey": "SK-INTERNAL-KEY",
      "systemMessage": "You are a Senior Kotlin Developer..."
    }
  ],
  "tabAutocompleteModel": {
    "title": "Starcoder",
    "provider": "openai",
    "model": "starcoder",
    "apiBase": "http://litellm-proxy.internal:4000"
  }
}`;

export const LITELLM_START_SCRIPT = `#!/bin/bash
# start-litellm.sh

# 1. Environment Variables for Azure OpenAI
# Ersetze diese mit den echten TEAM Azure Credentials
export AZURE_API_KEY="INSERT_YOUR_AZURE_KEY_HERE"
export AZURE_API_BASE="https://team-internal-ai.openai.azure.com/"
export AZURE_API_VERSION="2023-07-01-preview"

# 2. Start LiteLLM Proxy
# Maps 'gpt-4' model to your Azure deployment named 'gpt-4-deployment'
echo "Starting LiteLLM Proxy on port 4000..."

# Installation: pip install litellm[proxy]
litellm \\
  --model azure/gpt-4-deployment \\
  --alias gpt-4 \\
  --port 4000 \\
  --detailed_debug
`;

export const LITELLM_CONFIG_YAML = `general_settings:
  master_key: sk-team-internal-1234 

model_list:
  - model_name: gpt-4
    litellm_params:
      model: azure/gpt-4-turbo
      api_base: os.environ/AZURE_API_BASE
      api_key: os.environ/AZURE_API_KEY
      api_version: "2023-05-15"
`;