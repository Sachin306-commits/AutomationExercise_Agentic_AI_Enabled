# User Story: SCRUM-101 - Automation Exercise New User Signup

## Story Title
As a new user, I want to complete the full signup process on Automation Exercise so that my account is created successfully.

---

## Story Description
Validate end-to-end signup flow from home page to account creation page using the provided test data.

---

## Application URL
https://automationexercise.com/

---

## Test Data
### New User Signup
- Name: Sachin Tiwari
- Email Address: Sachinexample@gmail.com

### Enter Account Information
- Title: Mr
- Name: Sachin Kumar Tiwari
- Email: Already filled from previous step (disabled field, do not edit)
- Password: Sachin306
- Date of Birth: 29-08-2000
- Checkbox 1: Sign up for our newsletter! (Checked)
- Checkbox 2: Receive special offers from our partners! (Checked)

### Address Information
- First Name: Sachin Kumar
- Last Name: Tiwari
- Company: Wipro
- Address: Logix Bloosm Zest
- Address 2: Noida Sec 143
- Country: India
- State: Uttar Pardesh
- City: Noida
- Zipcode: 24007
- Mobile Number: 7903809668

---

## Test Steps
1. Open https://automationexercise.com/
2. Click on Signup/Login button.
3. Go to New User Signup! section.
4. Fill Name as Sachin Tiwari.
5. Fill Email Address as Sachinexample@gmail.com.
6. Click Sign Up button.
7. On Enter Account Information section, fill:
	- Title: Mr
	- Name: Sachin Kumar Tiwari
	- Do not fill Email (it is already filled and disabled)
	- Password: Sachin306
	- Date of Birth: 29-08-2000
8. Mark tick on both checkboxes:
	- Sign up for our newsletter!
	- Receive special offers from our partners!
9. In Address Information, fill all details:
	- First Name: Sachin Kumar
	- Last Name: Tiwari
	- Company: Wipro
	- Address: Logix Bloosm Zest
	- Address 2: Noida Sec 143
	- Country: India
	- State: Uttar Pardesh
	- City: Noida
	- Zipcode: 24007
	- Mobile Number: 7903809668
10. Click Create Account button.

---

## Expected Result
- User can navigate to Signup/Login page.
- User can submit New User Signup details.
- User can fill Enter Account Information form.
- Email field on signup details page remains prefilled and disabled.
- Both checkboxes are selected successfully.
- User can fill Address Information and select India from Country dropdown.
- User can click Create Account and see account creation success message.
