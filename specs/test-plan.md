# InfestSnap Core User Operations Test Plan

## Application Overview

Explore the authenticated InfestSnap agriculture-management demo through its dashboard analytics, client and project directories, crop catalog, and infestation recommendations. Each scenario starts in a fresh browser context with the authorized QA account loaded from secure test configuration; never hard-code passwords. Use seeded records for read-only coverage and disposable uniquely named QA records for creation scenarios, with cleanup by the test environment reset.

## Test Scenarios

### 1. Core user operations

**Seed:** `tests/seed.spec.ts`

#### 1.1. Sign in and review dashboard analytics

**File:** `tests/infestsnap/dashboard-analytics.spec.ts`

**Steps:**
  1. In a fresh browser context, open https://infsnap.niruthiapptesting.com/ and sign in using the authorized test account from secure configuration
    - expect: The sign-in page has Email and Password fields and a Login button.
    - expect: Sign-in succeeds, a success notification appears, and the Dashboard loads with the signed-in user shown.
  2. Review the default Dashboard filters, KPI cards, Action Center, profile-completion summary, and charts.
    - expect: Dashboard KPI cards, Action Center, profile completion, and chart content or empty states render without loading errors.
    - expect: Client, State, District, Crop, From Date, and To Date controls are visible; District is disabled until a State is selected.
  3. Choose a client and state, then choose an available district and crop.
    - expect: Each selected value is shown in its filter control.
    - expect: Dashboard metrics and charts update for the selected scope without stale results.
  4. Set a valid From Date and To Date range, then attempt a range with From Date later than To Date.
    - expect: A valid date range is accepted and date-dependent dashboard content updates.
    - expect: A reversed date range is rejected or clearly validated rather than silently accepted.
  5. Select Reset.
    - expect: Filters and dates return to their defaults, District is disabled, and Reset returns to its initial disabled state.

#### 1.2. Search clients and validate adding a client

**File:** `tests/infestsnap/client-directory.spec.ts`

**Steps:**
  1. Open Clients and inspect the directory, then search for a seeded client by name and by phone; clear the search.
    - expect: The directory shows Name, Status, Actions, Client Id, Logo, Email, and Phone columns.
    - expect: Each query returns matching clients, and clearing restores the directory and pagination.
  2. Search for a value that does not match any client.
    - expect: A clear empty-results state appears without unrelated rows or an application error.
  3. Open Add and submit the client form with required fields blank.
    - expect: The Add New Client form exposes required Client Name, Client Email, and Contact Number fields, an optional logo, and a status choice.
    - expect: Submission is blocked with required-field validation and no client is created.
  4. Enter invalid email and non-10-digit phone values and attempt submission.
    - expect: Invalid values are rejected with clear validation and no client is added.
  5. Create a uniquely named disposable QA client with a valid unique email and 10-digit phone, leaving the optional logo empty and default status unchanged.
    - expect: The client is created once and appears in the directory with the submitted details and status.
    - expect: The disposable record is removed by the QA reset/cleanup process.

#### 1.3. Find a project and inspect its configuration

**File:** `tests/infestsnap/project-directory.spec.ts`

**Steps:**
  1. Open Projects and inspect the client filter, project-name search, project cards, and View action.
    - expect: Project Management shows a Client filter, project-name search, and project cards with status, unique ID, state/crop summaries, created date, and View action.
  2. Choose a client with seeded projects and search for a known project belonging to that client.
    - expect: The matching project is displayed and the selected client filter is applied.
  3. Select View on the matching project.
    - expect: The detail view identifies the project and its owning client.
    - expect: Configured states and districts, crops and varieties, status, and created date are displayed consistently with the project card.
  4. Close the detail view, search for a deliberately nonexistent project name, then clear the search.
    - expect: No unrelated project appears for the unmatched query.
    - expect: Clearing the query restores projects available for the selected client.

#### 1.4. Search and inspect the crop catalog

**File:** `tests/infestsnap/crop-catalog.spec.ts`

**Steps:**
  1. Open Crops and search for a seeded crop by name, then by keyword.
    - expect: Matching records show crop name, keyword, variety/stage/calendar counts, seasons, status, Is Sown, Has Double Pruning, and actions.
  2. Search for a term with no matches, clear the search, and navigate to another catalog page.
    - expect: The unmatched query shows a clear empty state.
    - expect: Clearing restores the catalog, and pagination/rows-per-page controls show the correct rows and entry range.

#### 1.5. Filter infestations and inspect recommendations

**File:** `tests/infestsnap/infestation-reference.spec.ts`

**Steps:**
  1. Open Infestations and inspect the Crop and Status filters, search field, and list actions.
    - expect: The list provides Crop and Status filters, search, and Add Infestation.
    - expect: Rows show infestation name, crop, keyword, lifecycle image control, status, and available actions.
  2. Filter by a crop and status, then search for a known infestation associated with the selected crop.
    - expect: Selected filters and search are applied together and only matching rows are shown.
    - expect: Clearing the filters/search restores the baseline list.
  3. Open Details for a seeded infestation and inspect its recommendation list; open Symptoms and preview an available image if present.
    - expect: The detail view identifies the selected infestation and crop.
    - expect: Recommendation rows show severity, recommendation content, DAP, and image controls.
    - expect: Symptoms and image previews correspond to the selected record and can be closed without changing record data.
