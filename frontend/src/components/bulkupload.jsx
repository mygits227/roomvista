import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import * as XLSX from "xlsx";
import "../styles/bulkupload.css";



function BulkUpload() {

    const navigate = useNavigate();

    const [data, setData] = useState([]);


    // ==========================================
    // READ EXCEL FILE
    // ==========================================

    const handleFile = (e) => {

        const file = e.target.files[0];


        if (!file) {

            return;

        }


        const reader = new FileReader();


        reader.onload = (event) => {

            const workbook = XLSX.read(

                event.target.result,

                {
                    type: "binary"
                }

            );


            const sheetName =

                workbook.SheetNames[0];


            const sheet =

                workbook.Sheets[sheetName];


            const excelData =

                XLSX.utils.sheet_to_json(sheet);


            console.log(excelData);


            setData(excelData);

        };


        reader.readAsBinaryString(file);

    };


    // ==========================================
    // UPLOAD ROOM DATA
    // ==========================================

    const uploadData = async () => {

        console.log(data);


        if (data.length === 0) {

            alert("Please select an Excel file");

            return;

        }


        try {

            const user_id =

                sessionStorage.getItem("user_id");


            const res = await axios.post(

                "https://zealous-possibility-production-b1ef.up.railway.app/bulk-upload-rooms",

                {

                    user_id: user_id,

                    rooms: data

                }

            );


            alert(

                res.data.message +

                "\n\nInserted: " +

                res.data.inserted +

                "\nSkipped: " +

                res.data.skipped

            );


            // Go back to Add Room page

            navigate("/my-design");


        } catch (err) {

            console.log(err);


            alert(

                err.response?.data?.message ||

                "Bulk upload failed"

            );

        }

    };


    return (

        <div className="bulk-page">


            <div className="bulk-container">


                <h1>

                    Bulk Upload Room Designs

                </h1>


                <p>

                    Upload multiple room designs using an Excel file.

                </p>


                <div className="file-input">

                    <input

                        type="file"

                        accept=".xlsx,.csv,.xls"

                        onChange={handleFile}

                    />

                </div>


                <button

                    className="upload-btn"

                    onClick={uploadData}

                >

                    Upload

                </button>


                <button

                    className="back-btn"

                    onClick={() =>
                        navigate("/my-design")
                    }

                >

                    Back

                </button>


            </div>


        </div>

    );

}


export default BulkUpload;