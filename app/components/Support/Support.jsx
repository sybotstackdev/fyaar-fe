"use client"
import React, { useEffect, useState } from 'react'
import {
	Table,
	TableHeader,
	TableHeaderRow,
	TableHeaderCell,
	TableBody,
	TableRow,
	TableCell,
} from '../Layout/Table'
import Pagination from '../ui/Pagination'
import Input from '../ui/Input'
import { useSupportApi } from '../../hooks/apiServiceHooks/useSupportApi'
import useDebounce from '../../hooks/useDebounce'

const getStatusStyles = (status) => {
	switch (status) {
		case 'new':
			return 'bg-blue-100 text-blue-800'
		case 'open':
			return 'bg-yellow-100 text-yellow-800'
		case 'closed':
			return 'bg-green-100 text-green-800'
		default:
			return 'bg-gray-100 text-gray-800'
	}
}

const getPriorityStyles = (priority) => {
	switch (priority) {
		case 'high':
			return 'bg-red-100 text-red-800'
		case 'medium':
			return 'bg-yellow-100 text-yellow-800'
		case 'low':
			return 'bg-green-100 text-green-800'
		default:
			return 'bg-gray-100 text-gray-800'
	}
}

const Support = () => {
	const { loading, error, getContacts } = useSupportApi()
	const [contacts, setContacts] = useState([])
	const [pagination, setPagination] = useState({ page: 1, limit: 10, totalPages: 0, currentPage: 1 })
	const [searchTerm, setSearchTerm] = useState('')
	const debouncedSearchTerm = useDebounce(searchTerm, 500)

	const fetchContacts = async (page = 1, search = debouncedSearchTerm) => {
		const response = await getContacts({ page, limit: 10, search })
		const data = response?.data || {}
		setContacts(data.contacts || [])
		setPagination({
			page: data?.pagination?.currentPage || 1,
			limit: data?.pagination?.limit || 10,
			totalPages: data?.pagination?.totalPages || 0,
			currentPage: data?.pagination?.currentPage || 1,
		})
	}

	useEffect(() => { fetchContacts(1, '') }, [])
	useEffect(() => { fetchContacts(1, debouncedSearchTerm) }, [debouncedSearchTerm])

	return (
		<div className="space-y-6 ">
			<div className="flex items-center justify-between">
				<div>
					<h1 className="text-2xl font-bold text-gray-900">Support Tickets</h1>
					<p className="text-gray-600 mt-1">List of recent support requests</p>
				</div>
			</div>

			<div className="flex gap-3">
				<Input value={searchTerm} onChange={(e)=>setSearchTerm(e.target.value)} placeholder="Search by name, email, message" />
			</div>

			<div className="overflow-x-auto">
				<Table>
					<TableHeader>
						<TableHeaderRow>
							<TableHeaderCell className="w-1/6">Name</TableHeaderCell>
							<TableHeaderCell className="w-1/6">Email</TableHeaderCell>
							<TableHeaderCell className="w-2/6">Message</TableHeaderCell>
							<TableHeaderCell className="w-1/12">Priority</TableHeaderCell>
							<TableHeaderCell className="w-1/12">Status</TableHeaderCell>
							<TableHeaderCell className="w-1/6">Created</TableHeaderCell>
						</TableHeaderRow>
					</TableHeader>
					<TableBody>
						{contacts.map((t) => (
							<TableRow key={t._id}>
								<TableCell className="w-1/6">
									<span className="font-medium text-gray-900 truncate">{t.fullName}</span>
								</TableCell>
								<TableCell className="w-1/6">
									<span className="text-gray-700 truncate">{t.email}</span>
								</TableCell>
								<TableCell className="w-2/6">
									<span className="text-gray-600 truncate block" title={t.message}>{t.message}</span>
								</TableCell>
								<TableCell className="w-1/12">
									<span className={`capitalize inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPriorityStyles(t.priority)}`}>{t.priority}</span>
								</TableCell>
								<TableCell className="w-1/12">
									<span className={`capitalize inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusStyles(t.status)}`}>{t.status}</span>
								</TableCell>
								<TableCell className="w-1/6">
									<span className="text-sm text-gray-600">{new Date(t.createdAt).toLocaleString()}</span>
								</TableCell>
							</TableRow>
						))}
					</TableBody>
				</Table>
			</div>

			{contacts.length > 0 && (
				<Pagination pagination={{
					page: pagination.currentPage,
					limit: pagination.limit,
					totalPages: pagination.totalPages,
				}} getData={(p)=>fetchContacts(p, debouncedSearchTerm)} debouncedSearchTerm={debouncedSearchTerm} name="contacts" />
			)}
		</div>
	)
}

export default Support


