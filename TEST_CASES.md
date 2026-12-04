1. Test Cases and Results
ID	Test Input	Expected Result	Actual Result	Status
TC-01	Both fields empty	Email required	Email required	Pass
TC-02	Email empty, password filled	Email required	Email required	Pass
TC-03	Valid email, password empty	Password required	Password required	Pass
TC-04	Invalid email nida123	Invalid email	Invalid email	Pass
TC-05	Valid email and password	Validation successful	Validation successful	Pass
TC-06	Email contains spaces	Email required	Email required	Pass
TC-07	Password contains spaces	Password required	Password required	Pass
TC-08	nida@gmail	Invalid email	Invalid email	Pass
TC-09	nidagmail.com	Invalid email	Invalid email	Pass
TC-10	Valid email, password abc123	Validation successful	Validation successful	Pass


2. Testing Summary
Description	Result
Total Test Cases	10
Passed	10
Failed	0
Success Rate	100%

3. Test Execution Conclusion
The login page was tested using 10 test cases. Different inputs were provided, including empty fields, invalid email addresses, valid email addresses, and blank spaces.

The expected results were compared with actual results. All test cases passed in this sample report. The login form successfully performed input validation.