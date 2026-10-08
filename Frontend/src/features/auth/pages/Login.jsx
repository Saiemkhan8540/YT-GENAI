import React,{useState} from 'react'
import { useNavigate, Link } from 'react-router-dom'
import "../auth.form.scss"
import { useAuth } from '../hooks/useAuth'
import PasswordInput from '../components/PasswordInput'

const Login = () => {

    const { handleLogin } = useAuth()
    const navigate = useNavigate()

    const [ email, setEmail ] = useState("")
    const [ password, setPassword ] = useState("")
    const [ error, setError ] = useState("")
    const [ submitting, setSubmitting ] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError("")
        setSubmitting(true)
        const loginError = await handleLogin({email,password})
        setSubmitting(false)
        if (loginError) {
            setError(loginError)
            return
        }
        navigate('/')
    }

    return (
        <main className='auth-page'>
            <div className="form-container">
                <div className='auth-heading'>
                    <h1>Welcome <span className='highlight'>Back</span></h1>
                    <p>Login to continue to your interview plans</p>
                </div>

                {error && <div className='auth-alert' role='alert'>{error}</div>}

                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label htmlFor="email">Email</label>
                        <input
                            required
                            onChange={(e) => { setEmail(e.target.value) }}
                            type="email" id="email" name='email' placeholder='Enter email address' autoComplete='email' />
                    </div>
                    <div className="input-group">
                        <label htmlFor="password">Password</label>
                        <PasswordInput id='password' autoComplete='current-password' onChange={(e) => { setPassword(e.target.value) }} />
                    </div>
                    <button type='submit' className='button primary-button' disabled={submitting}>
                        {submitting ? <><span className='btn-spinner' aria-hidden='true' />Logging in...</> : 'Login'}
                    </button>
                </form>
                <p className="auth-switch">Don't have an account? <Link to={"/register"} >Register</Link> </p>
            </div>
        </main>
    )
}

export default Login
