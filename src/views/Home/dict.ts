export const AUDIT_STATUS = {
    WAIT_REVIEWED: 1,
    LEAVEING: 2,
    FAILED: 3,
};

export const LEAVE_STATUS = {
    NOT_STARTED: 0,
    ON_LEAVE: 1,
    FINISHED: 2,
    MANUAL_FINISHED: 3,
    label: {
        0: '未开始',
        1: '请假中',
        2: '已结束',
        3: '提前结束',
    },
};
