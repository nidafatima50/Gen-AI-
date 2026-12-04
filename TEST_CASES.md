# Login Page Testing Report

## Test Cases and Results

| ID | Test Input | Expected Result | Actual Result | Status |
|---|---|---|---|---|
| TC-01 | Both fields empty | Email required | Email required | Pass |
| TC-02 | Email empty | Email required | Email required | Pass |
| TC-03 | Password empty | Password required | Password required | Pass |
| TC-04 | Invalid email | Invalid email | Invalid email | Pass |
| TC-05 | Valid inputs | Validation successful | Validation successful | Pass |
| TC-06 | Email spaces | Email required | Email required | Pass |
| TC-07 | Password spaces | Password required | Password required | Pass |
| TC-08 | nida@gmail | Invalid email | Invalid email | Pass |
| TC-09 | nidagmail.com | Invalid email | Invalid email | Pass |
| TC-10 | Valid email and password | Validation successful | Validation successful | Pass |