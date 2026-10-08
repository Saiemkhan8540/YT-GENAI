import React,{useState} from 'react'
import { useNavigate, Link } from 'react-router-dom'
import "../auth.form.scss"
import { useAuth } from '../hooks/useAuth'
import PasswordInput from '../components/PasswordInput'

const Register = () => {

    const navigate = useNavigate()
    const [ username, setUsername ] = useState("")
    const [ email, setEmail ] = useState("")
    const [ password, setPassword ] = useState("")
    const [ error, setError ] = useState("")
    const [ submitting, setSubmitting ] = useState(false)

    const { handleRegister } = useAuth()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError("")
        setSubmitting(true)
        const registerError = await handleRegister({username,email,password})
        setSubmitting(false)
        if (registerError) {
            setError(registerError)
            return
        }
        navigate("/")
    }

    return (
        <main className='auth-page'>
            <div className="form-container">
                <div className='auth-heading'>
                    <h1>Create Your <span className='highlight'>Account</span></h1>
                    <p>Get a personalised AI interview strategy in minutes</p>
                </div>

                {error && <div className='auth-alert' role='alert'>{error}</div>}

                <form onSubmit={handleSubmit}>

                    <div className="input-group">
                        <label htmlFor="username">Username</label>
                        <input
                            required
                            onChange={(e) => { setUsername(e.target.value) }}
                            type="text" id="username" name='username' placeholder='Enter username' autoComplete='username' />
                    </div>
                    <div className="input-group">
                        <label htmlFor="email">Email</label>
                        <input
                            required
                            onChange={(e) => { setEmail(e.target.value) }}
                            type="email" id="email" name='email' placeholder='Enter email address' autoComplete='email' />
                    </div>
                    <div className="input-group">
                        <label htmlFor="password">Password</label>
                        <PasswordInput id='password' autoComplete='new-password' onChange={(e) => { setPassword(e.target.value) }} />
                    </div>

                    <button type='submit' className='button primary-button' disabled={submitting}>
                        {submitting ? <><span className='btn-spinner' aria-hidden='true' />Creating account...</> : 'Register'}
                    </button>

                </form>

                <p className="auth-switch">Already have an account? <Link to={"/login"} >Login</Link> </p>
            </div>
        </main>
    )
}

export default Register
