import { request } from '@src/utils/request';

export interface StudentMedicalCase {
    id: number;
    school: School;
    grade: Grade;
    class: Class;
    student: Student;
    leave_approval_order?: LeaveApprovalOrder;
    resumption_cert: ResumptionCert;
    disease_code: string;
    disease_name: string;
    diagnosed_at: string;
    suggested_return_at: any;
    actual_return_at: any;
    created_at: string;
}

export interface School {
    id: number;
    name: string;
    short_name: string;
}

export interface Grade {
    id: number;
    name: string;
    academic_year: string;
}

export interface Class {
    id: number;
    name: string;
    academic_year: string;
}

export interface Student {
    id: number;
    name: string;
    gender: string;
    age: number;
}

export interface LeaveApprovalOrder {
    id: number;
    leave_status: number;
    leave_status_str: string;
}

export interface ResumptionCert {
    status: number;
    status_definition: string;
    visit_url: string;
    tips?: string;
}

export interface StudentMedicalCaseParams {
    status?: 'leaving' | 'allow_return';
    class_text?: string;
    student_search: string;
    suspend_start_at?: string;
    suspend_end_at?: string;
    startDate?: number[];
    endDate?: number[];
    class_id?: string;
}

export interface ClassTreeItem {
    level: string;
    title: string;
    label: string;
    value: number | string;
    children: ClassTreeItem[];
}

export const getStudentMedicalCaseList = (params: StudentMedicalCaseParams) =>
    request<{ list: StudentMedicalCase[]; paginate: { total: number } }>({
        url: '/api/parent/student-medical-case/list',
        params,
        method: 'get',
        multiple: true,
    });

export const getClassTree = () =>
    request<ClassTreeItem[]>({
        url: '/api/teacher/class-tree',
        method: 'get',
    });

export const updateActualReturnAt = (params: { id: number; actual_return_at: string }) =>
    request({
        url: '/api/teacher/student-medical-case/update-actual-return-at',
        method: 'get',
        params,
    });

export const getResumptionCertVisitUrl = (params: { cert_file_code: string }) =>
    request<{ url: string }>({
        url: '/api/teacher/student-medical-case/resumption-cert-visit-url',
        method: 'get',
        params,
    });
