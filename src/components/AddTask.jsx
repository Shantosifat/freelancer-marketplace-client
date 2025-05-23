import React from "react";
import Swal from "sweetalert2";

const AddTask = () => {
  const user = {
    name: "John Doe", // Replace with auth context/user info
    email: "john@example.com",
  };

  const handleAddTask = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const taskdata = Object.fromEntries(formData.entries());
    console.log(taskdata);

    // const newTask = {
    //   title: form.title.value,
    //   category: form.category.value,
    //   description: form.description.value,
    //   deadline: form.deadline.value,
    //   budget: form.budget.value,
    //   name: user.name,
    //   email: user.email,
    // };

    // console.log(newTask);

    // Submit task to db

    fetch("https://freelance-marketplace-server-tau.vercel.app/addTask", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(taskdata),
    })
      .then((res) => res.json())
      .then((data) => {
        // console.log("after added task", data);
         if (data.insertedId) {
          console.log("Added Successfully");
          Swal.fire({
            title: "Task Added Successfully",
            icon: "success",
            draggable: true,
          });
          form.reset()
        }
      });
  };

  return (
    <div className="p-6 md:p-16">
      <div className="text-center space-y-4 mb-10">
        <h2 className="text-3xl md:text-4xl font-bold">📝 Add a New Task</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          List your task with all the details so freelancers can find and
          complete it efficiently.
        </p>
      </div>

      <form onSubmit={handleAddTask} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Task Title */}
          <fieldset className="bg-base-200 border border-base-300 rounded-box p-4">
            <label className="label">Task Title</label>
            <input
              type="text"
              name="title"
              className="input w-full"
              placeholder="e.g. Build a landing page"
              required
            />
          </fieldset>

          {/* Category */}
          <fieldset className="bg-base-200 border border-base-300 rounded-box p-4">
            <label className="label">Category</label>
            <select name="category" className="select w-full" required>
              <option value="">-- Select Category --</option>
              <option>Web Development</option>
              <option>Design</option>
              <option>Writing</option>
              <option>Marketing</option>
              <option>Data Entry</option>
            </select>
          </fieldset>

          {/* Deadline */}
          <fieldset className="bg-base-200 border border-base-300 rounded-box p-4">
            <label className="label">Deadline</label>
            <input
              type="date"
              name="deadline"
              className="input w-full"
              required
            />
          </fieldset>

          {/* Budget */}
          <fieldset className="bg-base-200 border border-base-300 rounded-box p-4">
            <label className="label">Budget ($)</label>
            <input
              type="number"
              name="budget"
              className="input w-full"
              placeholder="e.g. 150"
              required
            />
          </fieldset>
        </div>

        {/* Description */}
        <fieldset className="bg-base-200 border border-base-300 rounded-box p-4">
          <label className="label">Description</label>
          <textarea
            name="description"
            className="textarea w-full"
            rows="4"
            placeholder="Describe what needs to be done..."
            required
          ></textarea>
        </fieldset>

        {/* Read-only user info */}
        <div className="grid md:grid-cols-2 gap-6">
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
            <label className="label">User Name</label>
            <input
              type="text"
              name="name"
              className="input w-full"
              placeholder="Enter name"
              required
            />
          </fieldset>
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
            <label className="label">User Email</label>
            <input
              type="text"
              name="email"
              className="input w-full"
              placeholder="Enter email"
              required
            />
          </fieldset>
        </div>

        {/* Submit Button */}
        <button type="submit" className="btn btn-primary w-full mt-6">
           Add Task
        </button>
      </form>
    </div>
  );
};

export default AddTask;

{
  /* <fieldset className="bg-base-200 border border-base-300 rounded-box p-4">
            <label className="label">User Name</label>
            <input
              type="text"
              value=''
              readOnly
              className="input w-full bg-gray-100"
              name="name"
            />
          </fieldset>

          <fieldset className="bg-base-200 border border-base-300 rounded-box p-4">
            <label className="label">User Email</label>
            <input
              type="email"
              value=''
              readOnly
              className="input w-full bg-gray-100"
              name="email"
            />
          </fieldset> */
}
