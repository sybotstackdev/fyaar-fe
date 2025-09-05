"use client"
import { Edit, Trash2 } from 'lucide-react'
import {
    Table,
    TableHeader,
    TableHeaderRow,
    TableHeaderCell,
    TableBody,
    TableRow,
    TableCell,
    StatusBadge,
    Avatar,
    ActionButton
} from '../Layout/Table'

let data = [
    {
        "fullName": "Vivek SIngh",
        "penName": "43trerweretgerw",
        "email": "sandewreeweep@gmail.com",
        "phone": "8628045992",
        "ageGroup": "35–44",
        "languages": [
            "English",
            "Hinglish"
        ],
        "socialLinks": [
            "fdfbdf",
            "sfdgfb"
        ],
        "experienceLevel": "New (0–1 yr)",
        "publishedBefore": "Yes (self-published)",
        "sharedWork": [
            "Wattpad",
            "Instagram/Threads",
            "Other"
        ],
        "sharedWorkOther": "adsfdgfbdrgf",
        "wordCounts": [
            "Micro (<800)",
            "Standard (1,500–3,000)",
            "Flexible"
        ],
        "contentTypes": [
            "Novellas / Serialized Fiction",
            "Poetry",
            "Articles / Essays / Personal Narratives",
            "Chat/DM-style Fiction"
        ],
        "contentTypesOther": "",
        "genres": [
            "Romance",
            "Non-fiction / Real-life Inspired",
            "Other"
        ],
        "genresOther": "3245regffgr",
        "readyContent": "4–10 pieces",
        "monthlyOutput": "1–2",
        "writingSample": "sdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdv",
        "writingSampleFile": "",
        "motivation": "sdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffd",
        "originalContent": true,
        "agreeToReview": true,
        "registrationStatus": "pending",
        "createdAt": {
            "$date": "2025-09-05T17:57:49.070Z"
        },
        "updatedAt": {
            "$date": "2025-09-05T17:57:49.070Z"
        },
        "__v": 0
    },

    {
        "fullName": "Vivek SIngh",
        "penName": "43trerweretgerw",
        "email": "sandewreeweep@gmail.com",
        "phone": "8628045992",
        "ageGroup": "35–44",
        "languages": [
            "English",
            "Hinglish"
        ],
        "socialLinks": [
            "fdfbdf",
            "sfdgfb"
        ],
        "experienceLevel": "New (0–1 yr)",
        "publishedBefore": "Yes (self-published)",
        "sharedWork": [
            "Wattpad",
            "Instagram/Threads",
            "Other"
        ],
        "sharedWorkOther": "adsfdgfbdrgf",
        "wordCounts": [
            "Micro (<800)",
            "Standard (1,500–3,000)",
            "Flexible"
        ],
        "contentTypes": [
            "Novellas / Serialized Fiction",
            "Poetry",
            "Articles / Essays / Personal Narratives",
            "Chat/DM-style Fiction"
        ],
        "contentTypesOther": "",
        "genres": [
            "Romance",
            "Non-fiction / Real-life Inspired",
            "Other"
        ],
        "genresOther": "3245regffgr",
        "readyContent": "4–10 pieces",
        "monthlyOutput": "1–2",
        "writingSample": "sdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdv",
        "writingSampleFile": "",
        "motivation": "sdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffdsdfdgfbndffd",
        "originalContent": true,
        "agreeToReview": true,
        "registrationStatus": "pending",
        "createdAt": {
            "$date": "2025-09-05T17:57:49.070Z"
        },
        "updatedAt": {
            "$date": "2025-09-05T17:57:49.070Z"
        },
        "__v": 0
    }
]

const CreatorForm = () => {
    return (
        <>
            <div className="space-y-6 ">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Creator Management</h1>
                        <p className="text-gray-600 mt-1">Manage and organize your Creators</p>
                    </div>
                    {/* <button
                    onClick={() => handleAddNew()}
                    type='button'
                    disabled={buttonLoading}
                    className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <>
                        <Plus className="w-4 h-4 mr-2" />
                        Add Instruction
                    </>
                </button> */}
                </div>

                <Table>
                    <TableHeader>
                        <TableHeaderRow >
                            <TableHeaderCell
                                className="w-1/4 min-w-[100px]"
                            >
                                Name
                            </TableHeaderCell>
                            <TableHeaderCell
                                className="w-2/5 min-w-[100px]"
                            >
                                Email
                            </TableHeaderCell>

                            <TableHeaderCell
                                className="w-1/6 "
                            >
                                PenName
                            </TableHeaderCell>
                            <TableHeaderCell
                                className="w-1/6 min-w-[120px]"
                            >
                                Created
                            </TableHeaderCell>
                            <TableHeaderCell align="center" className="w-1/6 min-w-[120px]">Actions</TableHeaderCell>
                        </TableHeaderRow>
                    </TableHeader>
                    <TableBody>
                        {data.map((instruction) => (
                            <TableRow
                                key={instruction.id}
                                hover
                                className='!cursor-pointer'
                            >
                                <TableCell className="w-1/4 min-w-[200px]" >
                                    <div className="flex flex-col">
                                        <span className="font-medium text-gray-900 truncate">{instruction.fullName}</span>
                                    </div>
                                </TableCell>
                                <TableCell className="w-1/4 min-w-[200px]" >
                                    <div className="flex flex-col">
                                        <span className="font-medium text-gray-900 truncate">{instruction.email}</span>
                                    </div>
                                </TableCell>
                                <TableCell className="w-1/4 min-w-[200px]" >
                                    <div className="flex flex-col">
                                        <span className="font-medium text-gray-900 truncate">{instruction.penName}</span>
                                    </div>
                                </TableCell>
                                <TableCell className="w-1/6 min-w-[120px]">
                                    <span className="text-sm text-gray-600">
                                        {new Date(instruction.createdAt).toLocaleDateString()}
                                    </span>
                                </TableCell>
                                <TableCell align="center" className="w-1/6 min-w-[120px]">
                                    <div
                                        className="flex items-center justify-center space-x-2"
                                        onClick={(e) => e.stopPropagation()} // Prevent row click for action buttons
                                    >
                                        <ActionButton
                                            icon={<Edit className="w-4 h-4" />}
                                            variant="primary"
                                            title="Edit instruction"
                                            className='cursor-pointer'
                                        />
                                        <ActionButton
                                            icon={<Trash2 className="w-4 h-4" />}
                                            variant="danger"
                                            title="Delete instruction"
                                            className='cursor-pointer'
                                        />
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </>
    )
}

export default CreatorForm;