import express from "express";
import supabase from "../supabaseClient";
import validateEnrollment from "../middleware/validateEnrollment";

const router= express.Router();

//get 
router.get("/", async(req, res)=>{
    const {data, error}=await supabase.from("courses").select("*");

    if(error) return res.status(500).json(error);

    res.json(data);
})

//post 
router.post("/enroll", validateEnrollment, async (req , res)=>{
    const{student_name, course_id}= req.body;

    const {data, error}=await supabase.from("enrollments").insert([{student_name, course_id}]);

    if(error) return res.status(500).json(error);

    res.json(data);
});

//get enrolls
router.get("/enrollments", async (req , res)=>{

    const {data, error}= await supabase.from("enrollments").select("*");

    if(error) return res.status(500).json(error);

    res.json(data);
});

export default router;
