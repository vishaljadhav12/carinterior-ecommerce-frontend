import { useContext, useState } from "react";
import AuthContext from "../context/AuthContext";

const RegisterPage = () => {

    //Here we define javascript code

    //Why we use useState
    //We use the 'useState' hook to manage the form's input state for email and
    //as well as any loading or error states
    //This line initializes the 'email' state variable with an empty string and provides the 'setEmail' function to update
    const [email, setEmail] = useState('');

    //This line initializes the 'password_hash' state variable and its updater function 'setPassword' 
    const [password_hash, setPassword_hash] = useState('');

    //This line initializes the 'loading' state, which tracks whether the registration process is is in progress
    const [loading, setLoading] = useState(false);

    //This line initializes the 'error' state which will store any registration error message
    const [error, setError] = useState(null);

    const { registerAuth } = useContext(AuthContext);

    //Why we use an asynchronous function for 'handleSubmit'
    //The registration process involves a request to the backend, which is an
    //asynchronous operation. Using async/await makes the code more readable and
    //helps handle the sequence of events (sending the request, waiting for a response )...
    //This asynchronous function is called when the form is submitted
    const handleSubmit = async (e) => {
        //'e.preventDefault()' prevents the default form submission behaviour, which could cause a page reload
        e.preventDefault();

        //Set the loading state to 'true' to indicate that the registration process has started
        setLoading(true);

        //Clear any previous error messages before attempting a new registration
        setError(null);

        //A 'try...catch' block is used to handle success and failure of the asynchronous operation.
        try {
            //Call the 'register' function from the AuthContect
            //The 'await' keyword pauses the execution until the 'register' promise is resolved.
            await registerAuth(email, password_hash)
        } catch (error) {
            //If an error occurs during registration, the 'catch' block is executed..
            //Log the error to the console for debugging purposes
            console.error(error);

            //We check for a specific error message to provide a better feedback to the user
            //The '?' operator is a ternary operator, which is shorthand for an 'if...else' statement
            const errorMessage =
                error.errorMessage === 'Email already exist'
                    ? 'This email is already in use. Please try a different one'
                    : 'Failed to register. Please try again later';

            //Set the 'error' state with the appropriate message, which will be displayed to the user.
            setError(errorMessage);
        }


    }

    //The 'return' statement renders the component's JSX(React's syntax for HTML-like code)
    return (
        //We use the standard HTML tags with Bootstrap classes for styling to maintain
        //consistency across our components..
        //This is the main container 'div' with Bootstrap classes for centering content
        <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: '80vh' }}>
            {/*This 'div' acts as a card with padding, a shadow, and a fixed width */}
            <div className="card p-4 shadow-sm" style={{ width: '25rem' }}>
                {/* A heading for the form */}
                <h2 className="text-center mb-4">Register</h2>
                {/*We use conditional rendering to show an error message if the 'error' state is not null */}
                {/*If 'error' is a truthy value, the 'div' with the alert will be rendered */}
                {error && <div className="alert alert-danger"></div>}
                {/*The form element with an 'onSubmit' event handler that calls 'handleSubmit' function*/}

                <form onSubmit={handleSubmit}>
                    {/*A 'div' for the email input */}
                    <div className="mb-3">
                        {/*A label for the email input. 'htmlFor' links it to the input field's id */}
                        <label htmlFor="formEmail" className="form-label">Email Address</label>
                        {/*The email input field */}
                        <input
                            type="email"
                            className="form-control"
                            id="formEmail"
                            placeholder="Enter email"
                            //'value={email}' binds the input's value to the 'email' state
                            value={email}

                            //'onChange' updates the 'email' state whenever the user types..
                            onChange={(e) => setEmail(e.target.value)}

                            //'required' is a HTML attribute that makes the field mandatory'
                            required
                        />
                    </div>

                    {/*A div for the password_hash input group */}
                    <div className="mb-3">
                        {/*A label for the password_hash input.*/}
                        <label htmlFor="formPassword_hash" className="form-label">Password_hash</label>
                        {/*The password input field */}
                        <input
                            type="password_hash"
                            className="form-control"
                            id="formPassword_hash"
                            placeholder="Enter password_hash"
                            //'value={password}' binds the input's value to the 'password' state
                            value={password_hash}

                            //'onChange' updates the 'password' state whenever the user types..
                            onChange={(e) => setPassword_hash(e.target.value)}

                            //'required' is a HTML attribute that makes the field mandatory'
                            required
                        />
                    </div>

                    {/*The Submit Button */}
                    <button type="submit" className="btn btn-primary w-100"
                    //The 'disabled' attribute is set to 'true' if 'loading' is true
                    //preventing multiple submission while a request is in progress

                    >
                        {/*This uses a ternary operator to conditionally change the button's text */}
                        {/*based on the loading state */}
                        {loading ? 'Registering...' : 'Register'}

                    </button>

                </form>
            </div>
        </div>
    )
}

export default RegisterPage;