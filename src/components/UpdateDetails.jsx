import React from "react";
import { useLoaderData, useNavigate } from "react-router";
import Swal from "sweetalert2";

const UpdateDetails = () => {
  const data = useLoaderData();
  const navigate = useNavigate();
  const { _id, title, category, deadline, budget, description, name, email } =
    data;
  const handleUpdatedTask = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const updatedData = Object.fromEntries(formData.entries());
    console.log(updatedData);

    // send updated data to the db
    fetch(`https://freelance-marketplace-server-tau.vercel.app/addTask/${_id}`, {
      method: "PUT",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(updatedData),
    })
      .then((res) => res.json())
      .then((data) => {
        // console.log("after update", data);
        if (data.modifiedCount) {
          Swal.fire({
            position: "top-end",
            icon: "success",
            title: "Updated Successfully",
            showConfirmButton: false,
            timer: 1500,
          });
        }
        navigate('/postedTask')
      });
  };
  return (
    <div className="p-6 md:p-16">
      <div className="text-center space-y-4 mb-10">
        <h2 className="text-3xl md:text-4xl font-bold">📝 Update Task</h2>
      </div>

      <form onSubmit={handleUpdatedTask} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Task Title */}
          <fieldset className="bg-base-200 border border-base-300 rounded-box p-4">
            <label className="label">Task Title</label>
            <input
              type="text"
              name="title"
              defaultValue={title}
              className="input w-full"
              placeholder="e.g. Build a landing page"
              required
            />
          </fieldset>

          {/* Category */}
          <fieldset className="bg-base-200 border border-base-300 rounded-box p-4">
            <label className="label">Category</label>
            <select
              name="category"
              defaultValue={category}
              className="select w-full"
              required
            >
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
              defaultValue={deadline}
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
              defaultValue={budget}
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
            defaultValue={description}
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
              value={name}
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
              value={email}
              className="input w-full"
              placeholder="Enter email"
              required
            />
          </fieldset>
        </div>

        {/* Submit Button */}
        <button type="submit" className="btn btn-primary w-full mt-6">
          Update Task
        </button>
      </form>
    </div>
  );
};

export default UpdateDetails;
