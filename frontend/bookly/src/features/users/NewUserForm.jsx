import { useNavigate } from "react-router-dom"
import {ROLES} from "../../config/roles.js"
import { useAddNewUserMutation } from "./usersApiSlice"
import { useState } from "react"
import { useEffect } from "react";

const NAME_REGEX = /^[A-Za-z\s]{3,30}$/; 
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PWD_REGEX = /^[A-z0-9!@#$%]{4,12}$/



const NewUserForm = () => {

    const [addNewUser, {
        isLoading,
        isSuccess,
        isError,
        error
    }] = useAddNewUserMutation()

    const navigate = useNavigate()

    const[name, setName] = useState('')
    const[validName, setValidName] = useState(false)
    const[email, setEmail] = useState('')
    const[validEmail, setValidEmail] = useState(false)
    const[password, setPassword] = useState('')
    const[validPassword, setValidPassword] = useState(false)
    const[roles, setRoles] = useState(["User"])

    useEffect(() => {
        setValidName(NAME_REGEX.test(name))
    },[name])
    useEffect(() => {
        setValidEmail(EMAIL_REGEX.test(email))
    },[email])
    useEffect(() => {
        setValidPassword(PWD_REGEX.test(password))
    },[password])

    useEffect(() => {
        if (isSuccess) {
            setName('')
            setPassword('')
            setEmail('')
            setRoles([])
            navigate('/dash/users')
        }
    }, [isSuccess, navigate])

    const onNameChanged = e => setName(e.target.value)
    const onEmailChanged = e => setEmail(e.target.value)
    const onPasswordChanged = e => setPassword(e.target.value)

    const onRolesChanged = e => {
        const values = Array.from(
            e.target.selectedOptions,
            (option) => option.value
        )
        setRoles(values)
    }

    const canSave = [roles.length, validName, validEmail,validPassword].every(Boolean) && !isLoading

    const onSaveUserClicked = async (e) => {
        e.preventDefault()
        if (canSave) {
            await addNewUser({name,email,password,roles})
        }
    }

    const options = Object.values(ROLES).map(role => {
        return (
            <option 
            key={role}
            value={role}
            > {role} </option>
        )
    })

    const errClass = isError ? "errmsg" : "offscreen"
    const validNameClass = name && !validName ? 'form__input--incomplete' : ''
    const validEmailClass = email &&  !validEmail ? 'form__input--incomplete' : ''
    const validPwdClass = password && !validPassword ? 'form__input--incomplete' : ''
    const validRolesClass = !Boolean(roles.length) ? 'form__input--incomplete' : ''
    

  const content = (
    <>
            <p className={errClass}>{error?.data?.message}</p>

            <form className="form-user" onSubmit={onSaveUserClicked}>
                <div className="form__title-row">
                    <h2>New User</h2>
                     <button
                            title="Save"
                            disabled={!canSave}
                        >
                            Save
                        </button>
                    <div className="form__action-buttons">
                    </div>
                </div>
                <label className="form__label" htmlFor="name">
                    Name: <span className="nowrap">[3-20 letters]</span></label>
                <input
                    className={`form__input ${validNameClass}`}
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="off"
                    value={name}
                    onChange={onNameChanged}
                />
                <label className="form__label" htmlFor="email">
                    Email: <span className="nowrap">[valid email format]</span></label>
                <input
                    className={`form__input ${validEmailClass}`}
                    id="email"
                    name="email"
                    type="text"
                    autoComplete="off"
                    value={email}
                    onChange={onEmailChanged}
                />

                <label className="form__label" htmlFor="password">
                    Password: <span className="nowrap">[4-12 chars incl. !@#$%]</span></label>
                <input
                    className={`form__input ${validPwdClass}`}
                    id="password"
                    name="password"
                    type="password"
                    value={password}
                    onChange={onPasswordChanged}
                />

                <label className="form__label" htmlFor="roles">
                    ASSIGNED ROLES:</label>
                <select
                    id="roles"
                    name="roles"
                    className={`form__select ${validRolesClass}`}
                    multiple={true}
                    size="3"
                    value={roles}
                    onChange={onRolesChanged}
                >
                    {options}
                </select>

            </form>
        </>
       
  )
  return content 

}

export default NewUserForm
