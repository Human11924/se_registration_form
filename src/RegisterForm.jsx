import React from 'react'
import './RegisterForm.css'
import { toast, Toaster } from 'react-hot-toast';

export default function RegisterForm() {

    const [form, setForm] = React.useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    })

    function handleChange(event) {
        const { name, value } = event.target
        setForm(prev => ({ ...prev, [name]: value }))
    }



    const [errors, setErrors] = React.useState({})


    function validateForm() {
        const errors = {}

        if (!form.name.trim()) {
            errors.name = "Name is required"
        }

        if (!form.email.includes("@")) {
            errors.email = "Email must include @"
        }

        if (form.password.length < 6) {
            errors.password = "Password must be at least 6 characters"
        }

        if (form.password !== form.confirmPassword) {
            errors.confirmPassword = "Passwords do not match"
        }

        if (form.confirmPassword.length < 6) {
            errors.confirmPassword ="Confirm password must be at least 6 characters";
        }

        

        return errors
    }

    function handleSubmit(event) {
        event.preventDefault()

        const validationErrors = validateForm()
        
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors)
            return;
        }

        setErrors({})

        toast.success(`Registered successfully! Name: ${form.name} Email: ${form.email}`);

        console.log("From data: ", form)

        setForm({
            name: "",
            email: "",
            password: "",
            confirmPassword: ""
        })
    }




    
    return (
        <div className='page'>
            <Toaster position="top-right" />

            <h2>Registration Form</h2>

            <form onSubmit={handleSubmit}>
                <div className='input_container'>
                    <label>Name</label>
                    <input type="text" name="name" value={form.name} onChange={handleChange} className={`input ${errors.name ? "input-error" : ""}`} placeholder='Enter name'/>
                    {errors.name && <p className='error'>{errors.name}</p>}
                </div>

                <div className='input_container'>
                    <label>Email</label>
                    <input type="email" name="email" value={form.email} onChange={handleChange} className={`input ${errors.email ? "input-error" : ""}`} placeholder='Enter email'/>
                    {errors.email && <p className='error'>{errors.email}</p>}
                    
                </div>

                <div className='input_container'>
                    <label>Password</label>
                    <input type="password" name="password" value={form.password} onChange={handleChange} className={`input ${errors.password ? "input-error" : ""}`} placeholder='Enter password'/>
                    {errors.password && <p className='error'>{errors.password}</p>}
                </div>

                <div className='input_container'>
                    <label>Confirm Password</label>
                    <input type="password" name="confirmPassword" value={form.confirmPassword} onChange={handleChange} className={`input ${errors.confirmPassword ? "input-error" : ""}`} placeholder='Confirm password'/>
                    {errors.confirmPassword && <p className='error'>{errors.confirmPassword}</p>}
                </div>

                <button type="submit">Register</button>
            </form>
        </div>
    )
}
