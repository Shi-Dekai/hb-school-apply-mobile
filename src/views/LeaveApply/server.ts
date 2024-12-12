import { request } from '@src/utils/request';

export interface student {
    id: number;
    name: string;
    age: number;
    gender: number;
    gender_str: string;
    school: School;
    grade: Grade;
    class: Class;
    teacher: Teacher;
}

export interface School {
    id: number;
    name: string;
}

export interface Grade {
    id: number;
    name: string;
}

export interface Class {
    id: number;
    name: string;
}

export interface Teacher {
    id: number;
    contact_type: string;
    contact_name: string;
    contact_value: string;
    contact_label: string;
}

export interface LeaveApply {
    student_id: number;
    student_name: string;
    leave_type: number;
    symptoms: Symptom[];
    symptoms_codes: string[];
    diagnosed_diseases: DiagnosedDisease[];
    diagnosed_diseases_types: string[];
    leave_at_start: string;
    leave_at_start_period: number;
    leave_at_end: string;
    leave_at_end_period: number;
    sick_leave_certs: number[];
    contact_phone: string;
    remark: string;
    leave_reason: string;
}

export interface LeaveOrderDetail {
    id: number;
    student_id: number;
    leave_at_start: string;
    leave_at_start_period: number;
    leave_at_end: string;
    leave_at_end_period: number;
    leave_at: {
        start: string;
        end: string;
    };
    student: {
        name: string;
        gender: string;
        age: number;
    };
    leave_type: number;
    leave_type_str: string;
    leave_reason: string;
    symptoms: {
        id: number;
        symptom_code: string;
        symptom_name: string;
    }[];
    diagnosed_diseases: {
        id: number;
        disease_type: string;
        disease_name: string;
        desc: string;
    }[];
    diagnosed_at: string;
    sick_leave_cert_files: { id: number; file_name: string; file_extension: string; storage_path: string; visit_url: string }[];
    contact_phone: string;
    status: number;
    status_str: string;
    reject_reason: string;
    audit_user: {
        uid: string;
        name: string;
    };
    audit_remark: string;
    remark: string;
    workflow: {
        type: string;
        title: string;
        desc: string;
        time: string;
        remark: string;
    }[];
    submitted_at: string;
    audited_at: string;
}

export interface Symptom {
    code: string;
    name: string;
}

export interface DiagnosedDisease {
    disease_name: string;
    disease_type: string;
    desc: string;
}

export interface CommonFile {
    id: number;
    visit_url: string;
    path: string;
}

export const getStudentList = () =>
    request<student[]>({
        url: '/api/parent/students',
        method: 'get',
    });

export const getDiseasesList = () =>
    request<{ diseases: DiagnosedDisease[] }>({
        url: '/api/common/leave-approval-order/diagnosed-diseases',
        method: 'get',
    });

export const getSymptomsList = () =>
    request<{ symptoms: { code: string; name: string }[] }>({
        url: '/api/common/leave-approval-order/symptoms',
        method: 'get',
    });

export const getLeaveOrderDetail = (params: { id: number }) =>
    request<LeaveOrderDetail>({
        url: '/api/parent/leave-approval-order/details',
        method: 'get',
        params,
    });

export const submitLeaveApply = (data: Partial<LeaveApply>) =>
    request<{ symptoms: { code: string; name: string }[] }>({
        url: '/api/parent/leave-approval-order/submit',
        data,
        method: 'post',
    });

export const getPatriarchPhone = () =>
    request<{ phone: string }>({
        url: '/api/parent/leave-approval-order/last-contact-phone',
        method: 'get',
    });

export const commonUpload = (data: { file: File }) =>
    request<CommonFile>({
        url: '/api/common/upload',
        data,
        method: 'post',
    });
