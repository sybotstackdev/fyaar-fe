"use client";

import TopHeadingComp from "@/app/components/Common/TopHeadingComp";
import { useReportApi } from "@/app/hooks/apiServiceHooks/useReportApi";
import { BookOpen, Text } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

const SingleReportPage = () => {
  const { id } = useParams();
  const { getReportById, updateReport, loading } = useReportApi();
  const [report, setReport] = useState(null);

  const fetchReport = async () => {
    const response = await getReportById(id);
    if (response?.success) {
      setReport(response.data);
    }
  };

  useEffect(() => {
    if (id) fetchReport();
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-gray-500">Loading report...</p>
      </div>
    );
  }

  if (!report) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-red-500">No report found.</p>
      </div>
    );
  }

  return (
    <div className=" mx-auto bg-white p-6 mt-6">
      <TopHeadingComp
        title="Report Details"
        description="View complete report information"
      />

      <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4 text-sm mt-6 mb-6">
        <div>
          <dt className="font-medium text-gray-500">Book</dt>
          <dd className="mt-1">
            <Link href={`/dashboard/books/view/${report.book.id}`}>
              <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-lg">
                {report.book?.title}
              </span>
            </Link>
          </dd>
        </div>

        {/* <div>
          <dt className="font-medium text-gray-500">Report</dt>
          <dd className="mt-2">
            <span className="inline-block px-3 py-2 bg-gray-100 text-gray-800 rounded-lg whitespace-pre-line">
              {report.report}
            </span>
          </dd>
        </div> */}

        <div>
          <dt className="font-medium text-gray-500">Status</dt>
          <dd className="mt-1">
            <span
              className={`inline-block px-3 py-1 rounded-lg font-medium ${report.isRead
                  ? "bg-green-100 text-green-700"
                  : "bg-yellow-100 text-yellow-700"
                }`}
            >
              {report.isRead ? "Read" : "Unread"}
            </span>
          </dd>
        </div>

        <div>
          <dt className="font-medium text-gray-500">Created At</dt>
          <dd className="mt-1 text-gray-700">
            {new Date(report.createdAt).toLocaleString()}
          </dd>
        </div>

        {/* <div>
          <dt className="font-medium text-gray-500">Updated At</dt>
          <dd className="mt-1 text-gray-700">
            {new Date(report.updatedAt).toLocaleString()}
          </dd>
        </div> */}
      </dl>

      <div>
        {/* <div>
          <dt className="font-medium text-sm text-gray-500">Report</dt>
          <dd className="mt-2">
            <span className="inline-block text-sm px-3 py-2 bg-gray-100 text-gray-800  whitespace-pre-line capitalize">
              {report.report}
            </span>
          </dd>
        </div> */}

        <div>
              <h3 className="text-md font-medium text-gray-900 mb-2 flex items-center">
                <Text className="w-5 h-5 mr-2 text-gray-400" />
                Report
              </h3>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-gray-700 leading-relaxed whitespace-pre-wrap text-sm capitalize">
                  {report.report}
                </p>
              </div>
            </div>
      </div>
    </div>
  );
};

export default SingleReportPage;
