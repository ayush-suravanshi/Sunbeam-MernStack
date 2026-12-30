import {toast} from 'react-toastify'

    export default function Counter() {
        function handleIncrClick() {
        toast.success("incremented Button Clicked !")

    }

    function handledecrClick() {
        toast.error("decremented Button Clicked !")({autoClose: 2000,position:"top-center",theme:"colored"})
    }   
    function handleResetClick() {
        toast.info("Reset Button Clicked !")({autoClose: 2000,position:"top-center",theme:"colored"})
    }
    function handleChange(e) {
        console.log("Text:", e.target.value)
    }
    return <div>
        <h4>Counter</h4>
        <div>
<p> No Counting.Only alerts are shown.</p>
</div>
        <button onClick={handleIncrClick}className="btn btn-primary m-2">Increment</button>
        <button onClick={handledecrClick}className="btn btn-danger m-2">Decrement</button>
        <button onClick={handleResetClick}className="btn btn-success m-2">Reset</button>
    </div>
    }