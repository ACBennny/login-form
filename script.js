/********************************************************
 * Functioalities for a log in/Sign Up form
 * 
 * @author (Anyanwu Benedict Chuwkwuemeka)
 * @version 0.01
 ********************************************************/


    const devPage = "https://acbennny.netlify.app";
    
    const usrObj = 
    {
        "fullname": null,
        "email": null,
        "password": null,
        "phoneno": null,
    };

    const signin_form = 
    `
        <h1 class="hdr">Sign In</h1>
        <form action="" method="get" name="sign_in_form" id="signin_form_id" class="form_cls">
            <div class="bdr">
                <section class="sect">
                    <h4 class="ttl">Email</h4>
                    <div class="box">
                        <input type="email" name="em_inp_fld" id="em_inp_id" class="inp_cls" inputmode="email" minlength="7" placeholder="example@email.com" required="">
                    </div>
                    <p class="warn" id="em_warn"></p>
                </section>
                <section class="sect">
                    <h4 class="ttl">Password</h4>
                    <div class="box">
                        <input type="password" name="pw_inp_fld" id="pw_inp_id" class="inp_cls pwd_inp_fld" placeholder="••••••••" required="">
                        <div class="pw_tgl">
                            <div class="pw_icon pw_on">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="pw_svg">
                                    <path d="M9.75 12a2.25 2.25 0 1 1 4.5 0a2.25 2.25 0 0 1-4.5 0"></path>
                                    <path fill-rule="evenodd" d="M2 12c0 1.64.425 2.191 1.275 3.296C4.972 17.5 7.818 20 12 20s7.028-2.5 8.725-4.704C21.575 14.192 22 13.639 22 12c0-1.64-.425-2.191-1.275-3.296C19.028 6.5 16.182 4 12 4S4.972 6.5 3.275 8.704C2.425 9.81 2 10.361 2 12m10-3.75a3.75 3.75 0 1 0 0 7.5a3.75 3.75 0 0 0 0-7.5" clip-rule="evenodd"></path>
                                </svg>
                            </div>
                            <div class="pw_icon pw_off">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="pw_svg">
                                    <path fill-rule="evenodd" d="M1.606 6.08a1 1 0 0 1 1.313.526L2 7l.92-.394v-.001l.003.009l.021.045l.094.194c.086.172.219.424.4.729a13.4 13.4 0 0 0 1.67 2.237a12 12 0 0 0 .59.592C7.18 11.8 9.251 13 12 13a8.7 8.7 0 0 0 3.22-.602c1.227-.483 2.254-1.21 3.096-1.998a13 13 0 0 0 2.733-3.725l.027-.058l.005-.011a1 1 0 0 1 1.838.788L22 7l.92.394l-.003.005l-.004.008l-.011.026l-.04.087a14 14 0 0 1-.741 1.348a15.4 15.4 0 0 1-1.711 2.256l.797.797a1 1 0 0 1-1.414 1.415l-.84-.84a12 12 0 0 1-1.897 1.256l.782 1.202a1 1 0 1 1-1.676 1.091l-.986-1.514c-.679.208-1.404.355-2.176.424V16.5a1 1 0 0 1-2 0v-1.544c-.775-.07-1.5-.217-2.177-.425l-.985 1.514a1 1 0 0 1-1.676-1.09l.782-1.203c-.7-.37-1.332-.8-1.897-1.257l-.84.84a1 1 0 0 1-1.414-1.414l.797-.797a15.4 15.4 0 0 1-1.87-2.519a14 14 0 0 1-.591-1.107l-.033-.072l-.01-.021l-.002-.007l-.001-.002v-.001C1.08 7.395 1.08 7.394 2 7l-.919.395a1 1 0 0 1 .525-1.314" clip-rule="evenodd"></path>
                                </svg>
                            </div>
                        </div>
                    </div>
                    <p class="warn" id="pw_warn"></p>
                </section>
                <button type="submit" role="button" id="form_submit" class="form_btn sbmt_btn" title="Submit Form">Submit</button>
                <button type="button" role="button" onclick="init_signup_form()" class="form_btn reset_btn" title="Reset Form">Sign Up</button>
            </div>
        </form>
    `;

    const recover_form = 
    `
        <h1 class="hdr">Recover Your Account</h1>
        <form action="" method="get" name="recover_form" id="recover_form_id" class="form_cls">
            <div class="bdr">
                <section class="sect">
                    <h4 class="ttl">Email</h4>
                    <div class="box">
                        <input type="email" name="em_inp_fld" id="em_inp_id" class="inp_cls" inputmode="email" minlength="7" placeholder="example@email.com" required="">
                    </div>
                    <p class="warn" id="em_warn"></p>
                </section>
                <button type="submit" role="button" id="form_submit" class="form_btn sbmt_btn" title="Submit Form">Submit</button>
                <button type="button" role="button" onclick="init_signin_form()" class="form_btn reset_btn" title="Sign In">Sign In</button>
            </div>
        </form>
    `;

    const signup_form = 
    `
        <h1 class="hdr">Sign Up</h1>
        <form action="" method="get" name="sign_up_form" id="signup_form_id" class="form_cls">
            <div class="bdr">
                <section class="sect">
                    <h4 class="ttl">Full name</h4>
                    <div class="box">
                        <input type="text" name="fn_inp_fld" id="fn_inp_id" class="inp_cls" placeholder="Full Name" minlength="3" required="">
                    </div>
                    <p class="warn" id="fn_warn">Required</p>
                </section>
                <section class="sect">
                    <h4 class="ttl">Email</h4>
                    <div class="box">
                        <input type="email" name="em_inp_fld" id="em_inp_id" class="inp_cls" inputmode="email" minlength="7" placeholder="example@email.com" required="">
                    </div>
                    <p class="warn" id="em_warn"></p>
                </section>
                <section class="sect">
                    <h4 class="ttl">Password</h4>
                    <div class="box">
                        <input type="password" name="pw_inp_fld" id="pw_inp_id" class="inp_cls pwd_inp_fld" minlength="8" placeholder="••••••••" required="">
                        <div class="pw_tgl">
                            <div class="pw_icon pw_on">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="pw_svg">
                                    <path d="M9.75 12a2.25 2.25 0 1 1 4.5 0a2.25 2.25 0 0 1-4.5 0"></path>
                                    <path fill-rule="evenodd" d="M2 12c0 1.64.425 2.191 1.275 3.296C4.972 17.5 7.818 20 12 20s7.028-2.5 8.725-4.704C21.575 14.192 22 13.639 22 12c0-1.64-.425-2.191-1.275-3.296C19.028 6.5 16.182 4 12 4S4.972 6.5 3.275 8.704C2.425 9.81 2 10.361 2 12m10-3.75a3.75 3.75 0 1 0 0 7.5a3.75 3.75 0 0 0 0-7.5" clip-rule="evenodd"></path>
                                </svg>
                            </div>
                            <div class="pw_icon pw_off">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="pw_svg">
                                    <path fill-rule="evenodd" d="M1.606 6.08a1 1 0 0 1 1.313.526L2 7l.92-.394v-.001l.003.009l.021.045l.094.194c.086.172.219.424.4.729a13.4 13.4 0 0 0 1.67 2.237a12 12 0 0 0 .59.592C7.18 11.8 9.251 13 12 13a8.7 8.7 0 0 0 3.22-.602c1.227-.483 2.254-1.21 3.096-1.998a13 13 0 0 0 2.733-3.725l.027-.058l.005-.011a1 1 0 0 1 1.838.788L22 7l.92.394l-.003.005l-.004.008l-.011.026l-.04.087a14 14 0 0 1-.741 1.348a15.4 15.4 0 0 1-1.711 2.256l.797.797a1 1 0 0 1-1.414 1.415l-.84-.84a12 12 0 0 1-1.897 1.256l.782 1.202a1 1 0 1 1-1.676 1.091l-.986-1.514c-.679.208-1.404.355-2.176.424V16.5a1 1 0 0 1-2 0v-1.544c-.775-.07-1.5-.217-2.177-.425l-.985 1.514a1 1 0 0 1-1.676-1.09l.782-1.203c-.7-.37-1.332-.8-1.897-1.257l-.84.84a1 1 0 0 1-1.414-1.414l.797-.797a15.4 15.4 0 0 1-1.87-2.519a14 14 0 0 1-.591-1.107l-.033-.072l-.01-.021l-.002-.007l-.001-.002v-.001C1.08 7.395 1.08 7.394 2 7l-.919.395a1 1 0 0 1 .525-1.314" clip-rule="evenodd"></path>
                                </svg>
                            </div>
                        </div>
                    </div>
                    <p class="warn" id="pw_warn"></p>
                </section>
                <section class="sect">
                    <h4 class="ttl">Phone No.</h4>
                    <div class="box">
                        <input type="text" name="phn_inp_fld" id="phn_inp_id" class="inp_cls" minlength="5" maxlength="16" inputmode="tel" placeholder="0123456789" required="">
                    </div>
                    <p class="warn" id="phn_warn"></p>
                </section>
                <button type="submit" role="button" id="form_submit" class="form_btn sbmt_btn" title="Submit Form">Submit</button>
                <button type="button" role="button" onclick="init_signin_form()" class="form_btn reset_btn" title="Reset Form">Sign In</button>
            </div>
        </form>
    `;


    window.onload = () =>
    {
        document.querySelectorAll(".nav-items").forEach(item => item.onclick = () => document.querySelector("#nav-menu-chbx").checked = false);
        document.querySelectorAll(".reset-all").forEach((elem) => elem.onclick = () => document.querySelector("#form_base").innerHTML = "");
        document.querySelector(".get-started").onclick = () => init_signin_form();
    }


    // Toggle input types for selected fields
    function tgl_pass_fld_state()
    {
        const passFld = document.querySelectorAll(".form_cls .inp_cls.pwd_inp_fld");
        const tglPassBtn = document.querySelectorAll(".form_cls .pw_tgl");

        // Unhides the icon to change the input type of the password
        passFld.forEach((field, i) => 
        {
            field.addEventListener("input" , () => 
            {
                // If the length is greater than zero unhide icon
                if(field.value.length > 0)
                {
                    tglPassBtn[i].classList.add("active");
                    return;
                }

                // If less than zero covert type back to password and hide icon
                field.type = "password";
                tglPassBtn[i].classList.remove("active");
            });
        });

        // Allows user to change input type for password in order to see password via onclick
        tglPassBtn.forEach((one, i) => 
        {
            one.addEventListener("click" , () => 
            {
                if(one.getAttribute("visibility") === "on")
                {
                    passFld[i].type = "password";
                    one.removeAttribute("visibility");
                    return;
                }

                passFld[i].type = "text";
                one.setAttribute("visibility", "on");
            });
        });
    }


    function init_signin_form()
    {
        // Definitions

            document.querySelector("#form_base").innerHTML = signin_form;

            // The Form
            const theForm = document.querySelector("#signin_form_id");

            // See & Hide password
            tgl_pass_fld_state();

            // All Form fields
            const allFormFields = theForm.querySelectorAll(".inp_cls");

            // Email
            const new_email_cond = new RegExp("^[A-Za-z0-9@.%_+-]*$");
            const newEmail = document.querySelector("#em_inp_id");
            const newEmailWarn = document.querySelector("#em_warn");
            let isEmailValid = false;

            // Password
            const new_pass_cond = new RegExp("^[A-Za-z0-9!@#$%^&*_+-~`)(></\"?|]");
            const newPassword = document.querySelector("#pw_inp_id");
            const newPassWarn = document.querySelector("#pw_warn");
            let isPassValid = false;

            // Submit button
            const sbmtBtn = document.querySelector("#form_submit");

        
        // Prevent submission when switching to the next field
        
            allFormFields.forEach((fld) => 
            {
                fld.addEventListener("keydown", (e) => 
                {
                    if((typeof e !== "undefined") && (typeof e.key !== "undefined") && (e.key.toLowerCase() === "enter")) 
                        e.preventDefault();
                });
            });


        // Validates Input for Email

            // Conditions -
            /**
             *  1 - Should be valid and active
             *  2 - Will be verified before account can be created
             *  3 - Characters allowed a-z , A-Z , 0-9, hyphen(unltd), underscore(uLtd), period(1)
             */

            // Allows a-z , A-Z , 0-9, hyphen(unltd), underscore(uLtd), period(1)
            newEmail.addEventListener("beforeinput", (event) => 
            {
                if (event.data != null && !(new_email_cond.test(event.data))) 
                    event.preventDefault();
            });

            // Validation function For "Email"
            function validateNewEmail(event)
            {
                let eml = newEmail.value.toString().trim();
                let check_for_AtSign_in_Email = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

                // Checks if the field is empty
                if((event.data == null) && (eml === ""))
                {
                    newEmailWarn.textContent = "Required";
                    newEmailWarn.classList.add("active");
                    isEmailValid = false;
                }
                else if(!(check_for_AtSign_in_Email.test(eml)))
                {
                    newEmailWarn.textContent = "Invalid Email";
                    newEmailWarn.classList.add("active");
                    isEmailValid = false;
                }
                // If all conditions are met, the Email is valid, i.e "true";
                else
                {
                    newEmailWarn.textContent = "";
                    newEmailWarn.classList.remove("active");
                    isEmailValid = true;
                }
            }

            newEmail.addEventListener("input" , validateNewEmail);

            // Switch to the next field
            newEmail.onkeyup = (e) => 
            {
                if((typeof e === "undefined") || (typeof e.key === "undefined") || !(isEmailValid)) return;
                
                let key = e.key.toLowerCase();

                if(key === "enter")
                {
                    newPassword.focus();
                }
            }


        // Validates Input for Password

            // Conditions -
            /**
             *  1 - Must contain at least one of: "a-z" , "A-Z" , "0-9" , "special character"
             */

            // Password Regex - Allows all except spaces
            newPassword.addEventListener("beforeinput", (event) => 
            {
                if(event.data != null && !(new_pass_cond).test(event.data))
                event.preventDefault();
            });

            // Validation for Password
            function validateNewPassword(event) 
            {
                const pass = newPassword.value.toString();
                const userPass_Cond_SpecialChar = /\W/g;
                const userPass_Cond_num = /\d/g;
                const userPass_Cond_Lett_Upr = /[A-Z]/g;
                const userPass_Cond_Lett_Lwr = /[a-z]/g;

                // Checks if there is any value in the input feild
                if(((pass === "") && (pass.length <= 0)))
                {
                    if((newPassWarn != null))
                    {
                        newPassWarn.innerHTML = `Required`;
                        newPassWarn.classList.add("active");
                    }
                    isPassValid = false;
                }
                // Checks if the input fits the specified pattern
                else if(!(pass.match(userPass_Cond_SpecialChar) 
                    && pass.match(userPass_Cond_num)
                    && pass.match(userPass_Cond_Lett_Upr)
                    && pass.match(userPass_Cond_Lett_Lwr)
                ))
                {
                    isPassValid = false;
                }
                // Checks if the pattern is less "8" characters and above than "100" characters
                else if(((pass.length > 0) && (pass.length < 8)))
                {
                    isPassValid = false;
                }
                // If all checks are completed then it is accepted
                else
                {
                    if((newPassWarn != null))
                    {
                        newPassWarn.innerHTML = ``;
                        newPassWarn.classList.remove("active");
                    }
                    isPassValid = true;
                }
            }

            newPassword.addEventListener("input" , validateNewPassword);

            // Switch to the next field
            newPassword.onkeyup = (e) => 
            {
                if((typeof e === "undefined") || (typeof e.key === "undefined") || !(isPassValid)) return;
                
                let key = e.key.toLowerCase();

                if(key === "enter")
                {
                    sbmtBtn.click();
                }
            }



        // FORM SUBMISSION

            // In-Submission
            theForm.addEventListener("submit", (e) => 
            {
                // Stop any default action(s)
                e.preventDefault();

                // Return if invalid
                if(
                    (typeof usrObj.email === "string" && typeof usrObj.password === "string")
                    && (usrObj.email === newEmail.value.toString().toLowerCase()) 
                    && (usrObj.password === newPassword.value.toString())
                )
                {
                    // Go to dev's page if user prompts
                    const toGo = confirm(
                        `
                            Thanks for filling out the form.\n
                            Hit the button to check my other projects\n
                            or visit '${devPage}'
                        `
                    );

                    if(toGo) window.open(devPage, '_blank');

                    return;
                }
                
                alert("Invalid credentials or Account does not exist");
                
            });
    }


    function init_recover_form()
    {
        // Definitions

            document.querySelector("#form_base").innerHTML = recover_form;

            // The Form
            const theForm = document.querySelector("#recover_form_id");
        
            // See & Hide password
            tgl_pass_fld_state();

            // All Form fields
            const allFormFields = theForm.querySelectorAll(".inp_cls");

            // Email
            const new_email_cond = new RegExp("^[A-Za-z0-9@.%_+-]*$");
            const newEmail = theForm.querySelector("#em_inp_id");
            const newEmailWarn = theForm.querySelector("#em_warn");
            let isEmailValid = false;

            // Submit button
            const sbmtBtn = document.querySelector("#form_submit");

        
        // Prevent submission when switching to the next field
        
            allFormFields.forEach((fld) => 
            {
                fld.addEventListener("keydown", (e) => 
                {
                    if((typeof e !== "undefined") && (typeof e.key !== "undefined") && (e.key.toLowerCase() === "enter")) 
                        e.preventDefault();
                });
            });


        // Validates Input for Email

            // Conditions -
            /**
             *  1 - Should be valid and active
             *  2 - Will be verified before account can be created
             *  3 - Characters allowed a-z , A-Z , 0-9, hyphen(unltd), underscore(uLtd), period(1)
             */

            // Allows a-z , A-Z , 0-9, hyphen(unltd), underscore(uLtd), period(1)
            newEmail.addEventListener("beforeinput", (event) => 
            {
                if (event.data != null && !(new_email_cond.test(event.data))) 
                    event.preventDefault();
            });

            // Validation function For "Email"
            function validateNewEmail(event)
            {
                let eml = newEmail.value.toString().trim();
                let check_for_AtSign_in_Email = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

                // Checks if the field is empty
                if((event.data == null) && (eml === ""))
                {
                    newEmailWarn.textContent = "Required";
                    newEmailWarn.classList.add("active");
                    isEmailValid = false;
                }
                else if(!(check_for_AtSign_in_Email.test(eml)))
                {
                    newEmailWarn.textContent = "Invalid Email";
                    newEmailWarn.classList.add("active");
                    isEmailValid = false;
                }
                // If all conditions are met, the Email is valid, i.e "true";
                else
                {
                    newEmailWarn.textContent = "";
                    newEmailWarn.classList.remove("active");
                    isEmailValid = true;
                }
            }

            newEmail.addEventListener("input" , validateNewEmail);

            // Switch to the next field
            newEmail.onkeyup = (e) => 
            {
                if((typeof e === "undefined") || (typeof e.key === "undefined") || !(isEmailValid)) return;
                
                let key = e.key.toLowerCase();

                if(key === "enter")
                {
                    newPassword.focus();
                }
            }



        // FORM SUBMISSION
        
            // Check if all input is valid
            function isALLFormInpValid()
            {
                if((isEmailValid == true))
                {
                    return true;
                }
                return false;
            }

            // Pre-submission
            sbmtBtn.addEventListener("click", (e) => 
            {
                if(!isALLFormInpValid())
                {
                    e.preventDefault();
                    alert("All fields must be filled in correctly before submitting.");
                }
            });

            // In-Submission
            theForm.addEventListener("submit", (e) => 
            {
                // Stop any default action(s)
                e.preventDefault();

                // Clear old credentails
                usrObj.fullname = null;
                usrObj.email = null;
                usrObj.password = null;
                usrObj.phoneno = null;
                
                alert("Account deleted for Security reasons!");

                init_signup_form()
            });
    }


    function init_signup_form()
    {
        // Definitions

            document.querySelector("#form_base").innerHTML = signup_form;

            // The Form
            const theForm = document.querySelector("#signup_form_id");

            // See & Hide password
            tgl_pass_fld_state();

            // All Form fields
            const allFormFields = theForm.querySelectorAll(".inp_cls");

            // Full name
            const newFullName = document.querySelector("#fn_inp_id");
            const newFullNameWarn = document.querySelector("#fn_warn");
            let isFullNameValid = false;

            // Email
            const new_email_cond = new RegExp("^[A-Za-z0-9@.%_+-]*$");
            const newEmail = document.querySelector("#em_inp_id");
            const newEmailWarn = document.querySelector("#em_warn");
            let isEmailValid = false;

            // Password
            const new_pass_cond = new RegExp("^[A-Za-z0-9!@#$%^&*_+-~`)(></\"?|]");
            const newPassword = document.querySelector("#pw_inp_id");
            const newPassWarn = document.querySelector("#pw_warn");
            let isPassValid = false;

            // Phone Number
            const new_phone_cond = new RegExp("^[+0-9]*$");
            const newPhoneNo = document.querySelector("#phn_inp_id");
            const newPhoneNoWarn = document.querySelector("#phn_warn");
            let isPhoneNoValid = false;

            // Submit button
            const sbmtBtn = document.querySelector("#form_submit");

        
        // Prevent submission when switching to the next field
        
            allFormFields.forEach((fld) => 
            {
                fld.addEventListener("keydown", (e) => 
                {
                    if((typeof e !== "undefined") && (typeof e.key !== "undefined") && (e.key.toLowerCase() === "enter")) 
                        e.preventDefault();
                });
            });


        // Validates Input for Username

            // Conditions -
            /**
             *  1 - At least two (2) non-whitespace characters separated by a space
             */
            
            function validateFullName(event)
            {
                let fname = newFullName.value.toString().trim();
                let fullName_Condition = /^\s*\S+(?:\s+\S+)+\s*$/;

                // Checks if empty
                if((event.data == null) && (fname === ""))
                {
                    newFullNameWarn.textContent = "Required";
                    newFullNameWarn.classList.add("active");
                    isFullNameValid = false;
                }
                // Checks if Full name was entered
                else if(!(fullName_Condition.test(fname)))
                {
                    newFullNameWarn.textContent = "First and last name required";
                    newFullNameWarn.classList.add("active");
                    isFullNameValid = false;
                }
                else
                {
                    newFullNameWarn.textContent = "";
                    newFullNameWarn.classList.remove("active");
                    isFullNameValid = true;
                } 
            }

            newFullName.addEventListener("input" , validateFullName);

            // Switch to the next field
            newFullName.onkeyup = (e) => 
            {
                if((typeof e === "undefined") || (typeof e.key === "undefined") || !(isFullNameValid)) return;
                
                let key = e.key.toLowerCase();

                if(key === "enter")
                {
                    newEmail.focus();
                }
            }


        // Validates Input for Email

            // Conditions -
            /**
             *  1 - Should be valid and active
             *  2 - Will be verified before account can be created
             *  3 - Characters allowed a-z , A-Z , 0-9, hyphen(unltd), underscore(uLtd), period(1)
             */

            // Allows a-z , A-Z , 0-9, hyphen(unltd), underscore(uLtd), period(1)
            newEmail.addEventListener("beforeinput", (event) => 
            {
                if (event.data != null && !(new_email_cond.test(event.data))) 
                    event.preventDefault();
            });

            // Validation function For "Email"
            function validateNewEmail(event)
            {
                let eml = newEmail.value.toString().trim();
                let check_for_AtSign_in_Email = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

                // Checks if the field is empty
                if((event.data == null) && (eml === ""))
                {
                    newEmailWarn.textContent = "Required";
                    newEmailWarn.classList.add("active");
                    isEmailValid = false;
                }
                else if(!(check_for_AtSign_in_Email.test(eml)))
                {
                    newEmailWarn.textContent = "Invalid Email";
                    newEmailWarn.classList.add("active");
                    isEmailValid = false;
                }
                // If all conditions are met, the Email is valid, i.e "true";
                else
                {
                    newEmailWarn.textContent = "";
                    newEmailWarn.classList.remove("active");
                    isEmailValid = true;
                }
            }

            newEmail.addEventListener("input" , validateNewEmail);

            // Switch to the next field
            newEmail.onkeyup = (e) => 
            {
                if((typeof e === "undefined") || (typeof e.key === "undefined") || !(isEmailValid)) return;
                
                let key = e.key.toLowerCase();

                if(key === "enter")
                {
                    newPassword.focus();
                }
            }


        // Validates Input for Password

            // Conditions -
            /**
             *  1 - Must contain at least one of: "a-z" , "A-Z" , "0-9" , "special character"
             */

            // Password Regex - Allows all except spaces
            newPassword.addEventListener("beforeinput", (event) => 
            {
                if(event.data != null && !(new_pass_cond).test(event.data))
                event.preventDefault();
            });

            // Validation for Password
            function validateNewPassword(event) 
            {
                const pass = newPassword.value.toString();
                const userPass_Cond_SpecialChar = /\W/g;
                const userPass_Cond_num = /\d/g;
                const userPass_Cond_Lett_Upr = /[A-Z]/g;
                const userPass_Cond_Lett_Lwr = /[a-z]/g;

                // Checks if there is any value in the input feild
                if(((pass === "") && (pass.length <= 0)))
                {
                    if((newPassWarn != null))
                    {
                        newPassWarn.innerHTML = `Required`;
                        newPassWarn.classList.add("active");
                    }
                    isPassValid = false;
                }
                // Checks if the input fits the specified pattern
                else if(!(pass.match(userPass_Cond_SpecialChar) 
                    && pass.match(userPass_Cond_num)
                    && pass.match(userPass_Cond_Lett_Upr)
                    && pass.match(userPass_Cond_Lett_Lwr)
                ))
                {
                    if((newPassWarn != null))
                    {
                        newPassWarn.innerHTML = 
                        `
                            Password must contain:
                            </br>
                            1. Uppercase and lowercase letter
                            </br>
                            2. Special character ex. "/$%^&*"
                            </br>
                            3. A number 0-9
                            </br>
                            4. At least eight characters
                            </br>
                        `;
                        newPassWarn.classList.add("active");
                    }
                    isPassValid = false;
                }
                // Checks if the pattern is less "8" characters and above than "100" characters
                else if(((pass.length > 0) && (pass.length < 8)))
                {
                    if((newPassWarn != null))
                    {
                        newPassWarn.innerHTML = `Password length must be at least 8 characters`;
                        newPassWarn.classList.add("active");
                    }
                    isPassValid = false;
                }
                // If all checks are completed then it is accepted
                else
                {
                    if((newPassWarn != null))
                    {
                        newPassWarn.innerHTML = ``;
                        newPassWarn.classList.remove("active");
                    }
                    isPassValid = true;
                }
            }

            newPassword.addEventListener("input" , validateNewPassword);

            // Switch to the next field
            newPassword.onkeyup = (e) => 
            {
                if((typeof e === "undefined") || (typeof e.key === "undefined") || !(isPassValid)) return;
                
                let key = e.key.toLowerCase();

                if(key === "enter")
                {
                    newPhoneNo.focus();
                }
            }
            

        // Validates Input for Phone Number using E.164 standard for international numbers

            // Conditions -
            /**
             *  1 - Allows "+" along with up to 15 digits
             */

            // Phone Number regex
            newPhoneNo.addEventListener("beforeinput", (event) => 
            {
                if (event.data != null && !(new_phone_cond.test(event.data)))
                    event.preventDefault();
            });

            // Validate Phone Number
            function validatePhoneNo(event)
            {
                const phnInp = newPhoneNo.value.toString().trim().toLowerCase();
                const valPhnNo = /^\+?[1-9]\d{6,14}$/;
                
                if((event.data == null) && (phnInp === ""))
                {
                    newPhoneNoWarn.classList.add("active");
                    newPhoneNoWarn.textContent = "Required";
                }
                else if(!(valPhnNo.test(phnInp)))
                {
                    newPhoneNoWarn.classList.add("active");
                    newPhoneNoWarn.textContent = "Invalid Phone No.";
                    isPhoneNoValid = false;
                }
                else
                {
                    newPhoneNoWarn.classList.remove("active");
                    newPhoneNoWarn.textContent = "";
                    isPhoneNoValid = true;
                }
            }

            newPhoneNo.addEventListener("input", validatePhoneNo);

            // Switch to the next field
            newPhoneNo.onkeyup = (e) => 
            {
                if((typeof e === "undefined") || (typeof e.key === "undefined") || !(isPhoneNoValid)) return;
                
                let key = e.key.toLowerCase();

                if(key === "enter")
                {
                    cardNum.focus();
                }
            }



        // FORM SUBMISSION
        
            // Check if all input is valid
            function isALLFormInpValid()
            {
                if((
                    isFullNameValid == true && isEmailValid == true && isPassValid == true && isPhoneNoValid == true
                ))
                {
                    return true;
                }
                return false;
            }

            // Pre-submission
            sbmtBtn.addEventListener("click", (e) => 
            {
                if(!isALLFormInpValid())
                {
                    e.preventDefault();
                    alert("All fields must be filled in correctly before submitting.");
                }
            });

            // In-Submission
            theForm.addEventListener("submit", (e) => 
            {
                // Stop any default action(s)
                e.preventDefault();
                
                // Enter details
                if(isALLFormInpValid())
                {
                    usrObj.fullname = newFullName.value.toString();
                    usrObj.email = newEmail.value.toString();
                    usrObj.password = newPassword.value.toString();
                    usrObj.phoneno = newPhoneNo.value.toString();

                    console.log(usrObj)

                    alert(
                        `
                            Account Created Successfully.
                            Use your credentials below to sign in:

                            Fullname: ${usrObj.fullname.toString().split(" ")[0]}
                            Email: ${usrObj.email}
                            Password: ***********
                            Phone No.: ${usrObj.phoneno.toString().slice(0, 5)}...
                        `
                    );

                    init_signin_form();
                }
            });
    }
