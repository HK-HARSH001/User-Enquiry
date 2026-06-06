import React from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeadCell,
  TableRow,
} from "flowbite-react";
import EnquiryForm from "./EnquiryForm";
import { Button, ButtonGroup } from "flowbite-react";

const EnquiryList = ({ data , getAllListData, setFormData, getData}) => {


  let handleClickDel = (delId) => {
    axios
      .delete(
        `http://localhost:3000/api/website/enquiry/enquirydelete/${delId}`
      )
      .then(()=>{
        toast.success("successfully deleted")
        getAllListData()
  });
  };

  let handleClickEdit = (editId)=>{
    axios.get( `http://localhost:3000/api/website/enquiry/enquiryupdate/${editId}`)
    .then((res)=>{
      let datas = res.data
      
      setFormData(datas.enquiryData)
      .then(()=>{
        toast.success("successfully deleted")
        getAllListData()
  });
    })
  }

  return (
    <>
      <ToastContainer />
      <div className="ml-7 h-150 w-250 bg-gray-300">
        <h1 className="p-5 text-center font-bold text-4xl">EnquiryList</h1>
        <Table hoverable>
          <TableHead>
            <TableRow>
              <TableHeadCell>Sno</TableHeadCell>
              <TableHeadCell>Name</TableHeadCell>
              <TableHeadCell>Email</TableHeadCell>
              <TableHeadCell>Phone</TableHeadCell>
              <TableHeadCell>Message</TableHeadCell>
              <TableHeadCell>Update</TableHeadCell>
              <TableHeadCell>Delete</TableHeadCell>
            </TableRow>
          </TableHead>

          <TableBody className="divide-y">
            {
            data.enquirylists?.length >= 1 ? (
              data.enquirylists.map((item, index) => {
                return (
                  <TableRow
                    key={index}
                    className="bg-white dark:border-gray-700 dark:bg-gray-800"
                  >
                    <TableCell>{index + 1}</TableCell>
                    <TableCell>{item.name}</TableCell>
                    <TableCell>{item.email}</TableCell>
                    <TableCell>{item.phone}</TableCell>
                    <TableCell>{item.message}</TableCell>
                    <TableCell>
                      <ButtonGroup onClick={() => {
                            handleClickEdit(item._id);
                          }}>
                        <Button color="blue">Edit</Button>
                      </ButtonGroup>
                    </TableCell>
                    <TableCell>
                      <ButtonGroup>
                        <Button
                          color="red"
                          onClick={() => {
                            handleClickDel(item._id);
                          }}
                        >
                          Delete
                        </Button>
                      </ButtonGroup>
                    </TableCell>
                  </TableRow>
                );
              })
            ) : (
              <TableRow className="bg-white dark:border-gray-700 dark:bg-gray-800">
                <TableCell colSpan={7} className="text-center">
                  {" "}
                  No Data Found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </>
  );
};

export default EnquiryList;
