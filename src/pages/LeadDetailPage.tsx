import { NavLink, useNavigate, useParams } from "react-router-dom"
import Sidebar from "../components/Sidebar"
import React, { useEffect, useState } from "react"
import type { Comment, Lead } from "../types"
import { useDispatch, useSelector } from "react-redux"
import type { AppDispatch, RootState } from "../app/store"
import { fetchSales } from "../features/salesAgentSlice"


function LeadDetailPage() {
    const {id} = useParams()
    const [data,setData] = useState<Lead>()

    const dispatch = useDispatch<AppDispatch>()
    const {data:sales} = useSelector((state:RootState)=>state.sales)

    useEffect(()=>{
        dispatch(fetchSales())
    },[dispatch])

    const [comments,setComments] = useState<Comment[]>([])

    useEffect(()=>{
        const fetchApi = async()=>{
            const response = await fetch(`https://lms-backend-bay-eight.vercel.app/leads/${id}`)
            const data = await response.json()
            console.log("data",data)
            setData(data.data)

            const  responseComment = await fetch(`https://lms-backend-bay-eight.vercel.app/leads/${id}/comments`)
            const dataComment = await responseComment.json()
            console.log("dataComment",dataComment)
            setComments(dataComment)
        }
        fetchApi()
    },[id])

    // Adding Comment Api
    const [comment,setComment] = useState<string>("")
    const [commentBy,setCommentBy] = useState<string>("")

    const navigate = useNavigate()

    const handleSubmit = async(e: React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault()
        const response = await fetch(`https://lms-backend-bay-eight.vercel.app/leads/${id}/comments`,{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                commentText:comment,
                authorId:commentBy
            })
        })
        console.log("response comment",response)
        const data = await response.json()
        console.log("data comment",data)
        setComments([...comments,data.data])
        setComment("")
        setCommentBy("")
        navigate('/')
    }

  return (
     <div className="flex">
        <Sidebar/>
        <div className="flex-1" style={{marginLeft:"220px",padding:"1rem", marginTop:"5rem"}}>
            <h2 style={{ color: "#1E3A8A", marginBottom: "1rem" }}>{data?.name}</h2>
            <div style={{ textAlign: "left" }}>
                <p><strong>Source:</strong> {data?.source}</p>
                <p><strong>Sales Agent:</strong> {data?.salesAgent?.name}</p>
                <p><strong>Status:</strong> {data?.status}</p>
                <p><strong>Tags:</strong> {data?.tags.join(", ")}</p> 
                <p> <strong>Time to close:</strong> {data?.timeToClose}</p>
                <p style={{marginBottom:"1rem"}}><strong>Priority:</strong> {data?.priority}</p>
                <NavLink to={`/edit-lead/${data?.id}`} style={{background:"#1e3a8a",color:"white",padding:"0.5rem",borderRadius:"5px", marginTop:"2rem"}}>Updata Data</NavLink>
            </div>
            <div style={{ marginTop:"1rem",padding:"1rem", borderTop: "1px solid #ddd"}}>
                <h3 style={{ color: "#1E3A8A", marginBottom: "1rem" }}>Add Comment</h3>
                <form className="comment-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <textarea id="comment" onChange={(e)=>setComment(e.target.value)} placeholder="Enter comment"></textarea>
                    </div>
                    <div className="form-group">
                        <label htmlFor="CommentBy">Comment By: </label>
                        <select id="CommentBy" onChange={(e)=>setCommentBy(e.target.value)}>
                            {sales.map((sale)=>(
                                <option key={sale._id} value={sale._id}>{sale.name}</option>
                            ))}
                        </select>
                    </div>
                    <div className="form-actions">
                        <button type="submit">Submit</button>   
                    </div>
                </form>
            </div>
            <div>
                <h3 style={{ color: "#1E3A8A", marginBottom: "1rem" }}>Comments</h3>
                {
                    comments.map((comment)=>(
                        <div key={comment.id} style={{marginBottom:"1rem"}}>
                            <p>{comment.commentText}</p>
                            <p><strong>By:</strong>{comment.author}</p>
                            <p><strong>Date:</strong>{new Date(comment.createdAt).toLocaleDateString()}</p>
                        </div>
                    ))
                }
            </div>
        </div>
    </div>
  )
}

export default LeadDetailPage