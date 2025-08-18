import { request } from '@src/utils/request';
import type { ResumptionCert } from '@src/views/BackSchool/server';

export interface LeaveRecordItem {
    id: number;
    student_id: number;
    leave_at: LeaveAt;
    student: Student;
    leave_type: number;
    leave_type_str: string;
    leave_duration: string;
    leave_duration_str: string;
    remaining_time: string;
    remaining_time_str: string;
    return_at_str: string;
    status: number;
    status_str: string;
    reject_reason: string;
    audit_remark: string;
    submitted_at: string;
    audited_at: string;
    audit_user: string;
    is_cancel: 0 | 1;
    resumption_cert: ResumptionCert;
}

export interface LeaveAt {
    start: string;
    end: string;
}

export interface Student {
    name: string;
    gender: string;
    age: number;
}

export const getLeaveRecord = (params: { leave_type?: number; status?: number; leave_status?: number; is_cancel?: number }) =>
    request<{ list: LeaveRecordItem[]; paginate: { total: number } }>({
        url: '/api/parent/leave-approval-order/list',
        method: 'get',
        params,
        multiple: true,
    });

export const getParentInfo = () =>
    request<{ nickname: string; leave_request_count: number }>({
        url: '/api/parent/welcome',
        method: 'get',
    });

export const leaveApprovalOrderCancel = (data: { id: number }) =>
    request<{ nickname: string; leave_request_count: number }>({
        url: '/api/parent/leave-approval-order/cancel',
        method: 'post',
        data,
    });
