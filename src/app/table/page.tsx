'use client';

import Breadcrumbs from '@/components/BreadCrumbs';
import Table from '@/components/DataTable';
import { ChevronDown } from 'lucide-react';
import { Fragment, useRef, useState, ReactNode, CSSProperties } from 'react';

// Type definitions
interface ColumnChild {
    key: string | ((value: any) => any);
    title?: string;
    render?: (value: any, rowData: any, keyColumn: number) => ReactNode;
    renderHeader?: ReactNode;
    stylesHeader?: string;
    cellStyle?: string;
    onSort?: (sortString: string) => void;
}

interface Column {
    key?: string | ((value: any) => any);
    title?: string;
    render?: (value: any, rowData: any, keyColumn: number) => ReactNode;
    renderHeader?: ReactNode;
    stylesHeader?: string;
    cellStyle?: string;
    onSort?: (sortString: string) => void;
    children?: ColumnChild[];
}

interface TableParams {
    sort?: string;
    page?: number;
    size?: number;
    [key: string]: any;
}

interface ErrorType {
    message: string;
    [key: string]: any;
}

// Demo Component
const TableDemo = () => {
    const [sortState, setSortState] = useState('');
    const [loading, setLoading] = useState('resolved');

    // Sample data
    const sampleData = [
        { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'Active', salary: 75000 },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User', status: 'Active', salary: 65000 },
        { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'User', status: 'Inactive', salary: 55000 },
        { id: 4, name: 'Alice Brown', email: 'alice@example.com', role: 'Manager', status: 'Active', salary: 85000 },
        { id: 5, name: 'Charlie Wilson', email: 'charlie@example.com', role: 'User', status: 'Active', salary: 60000 },
        { id: 6, name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'Active', salary: 75000 },
        { id: 7, name: 'Jane Smith', email: 'jane@example.com', role: 'User', status: 'Active', salary: 65000 },
        { id: 8, name: 'Bob Johnson', email: 'bob@example.com', role: 'User', status: 'Inactive', salary: 55000 },
        { id: 9, name: 'Alice Brown', email: 'alice@example.com', role: 'Manager', status: 'Active', salary: 85000 },
        { id: 10, name: 'Charlie Wilson', email: 'charlie@example.com', role: 'User', status: 'Active', salary: 60000 },
    ];

    const handleSort = (sortString: string) => {
        setSortState(sortString);
        console.log('Sorting:', sortString);
    };

    // Define columns
    const columns = [
        {
            key: 'name',
            title: 'Full Name',
            onSort: handleSort,
            render: (value: any) => (
                <div className="font-medium text-gray-900">{value}</div>
            )
        },
        {
            key: 'email',
            title: 'Email Address',
            onSort: handleSort
        },
        {
            key: 'role',
            title: 'Role',
            onSort: handleSort,
            render: (value: string) => (
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${value === 'Admin' ? 'bg-red-100 text-red-800' :
                    value === 'Manager' ? 'bg-blue-100 text-blue-800' :
                        'bg-green-100 text-green-800'
                    }`}>
                    {value}
                </span>
            )
        },
        {
            key: 'status',
            title: 'Status',
            render: (value: string) => (
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${value === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                    }`}>
                    {value}
                </span>
            )
        },
        {
            key: 'salary',
            title: 'Salary',
            onSort: handleSort,
            render: (value: string) => (
                <span className="font-medium text-gray-900">
                    ${value.toLocaleString()}
                </span>
            )
        }
    ];

    const items: any = [
        { label: 'Tables', href: '#' }, // 'current: true' indicates the active item
    ];

    return (
        <div className="min-h-screen">
            <div className=" mx-auto">
                <div className='mb-6'>
                    <Breadcrumbs items={items} />
                </div>
                <div className="mb-4 flex gap-4">
                    <button
                        type='button'
                        onClick={() => setLoading('pending')}
                        className="px-4 py-2 cursor-pointer bg-blue-400 text-white rounded hover:bg-blue-500"
                    >
                        Show Loading
                    </button>
                    <button
                        type='button'
                        onClick={() => setLoading('resolved')}
                        className="px-4 py-2 cursor-pointer bg-green-600 text-white rounded hover:bg-green-700"
                    >
                        Show Data
                    </button>
                    <button
                        type='button'
                        onClick={() => setLoading('error')}
                        className="px-4 py-2 cursor-pointer bg-red-400 text-white rounded hover:bg-red-500"
                    >
                        Show Error
                    </button>
                </div>
                <div className="bg-white rounded-lg shadow">
                    <Table
                        columns={columns}
                        dataList={sampleData}
                        params={{ sort: sortState, page: 1, size: 10 }}
                        showNumber={true}
                        loading={loading}
                        error={loading === 'error' ? { message: 'Failed to load data. Please try again.' } : null}
                        customDataNotFoundMessage="No employees found"
                    />
                </div>

                <div className="mt-6 p-4 bg-white rounded-lg shadow">
                    <h3 className="text-lg font-medium text-gray-900 mb-2">Features:</h3>
                    <ul className="list-disc list-inside text-gray-600 space-y-1">
                        <li>Click column headers to sort (Name, Email, Role, Salary)</li>
                        <li>Drag column borders to resize columns</li>
                        <li>Resizable number column</li>
                        <li>Custom cell rendering for badges and formatting</li>
                        <li>Loading, error, and empty states</li>
                        <li>Responsive design with hover effects</li>
                    </ul>
                    {sortState && (
                        <div className="mt-3 p-2 bg-blue-50 text-gray-600 rounded">
                            <strong>Current Sort:</strong> {sortState}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default TableDemo;