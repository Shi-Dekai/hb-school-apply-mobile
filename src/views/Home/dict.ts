export const AUDIT_STATUS = {
    WAIT_REVIEWED: 1,
    LEAVEING: 2,
    FAILED: 3,
    label: {
        1: '待审核',
        2: '已通过',
        3: '已驳回',
    },
};

export const LEAVE_STATUS = {
    NOT_STARTED: 0,
    ON_LEAVE: 1,
    FINISHED: 2,
    label: {
        0: '未开始',
        1: '请假中',
        2: '已结束',
    },
};
