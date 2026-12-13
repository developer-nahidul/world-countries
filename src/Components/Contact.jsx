
// //props are used to pass data from parent component to child component
// // function Contact({ name, phone }) {
// //   return (
// //     <div>my name is {name} & my phone number is {phone}</div>
// //   )
// // }

// // export default Contact;



// //destructuring props in function parameter
function Contact({ name, phone }) {
  return (
    <div className="flex flex-col justify-center items-center gap-5 mt-5 bg-blue-300 py-1 rounded-lg">
      my name is {name} & my phone number is {phone}
    </div>
  )
}

export default Contact;

