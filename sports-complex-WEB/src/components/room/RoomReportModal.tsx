import { useEffect, useRef, useState } from 'react';
import { Modal } from 'react-bootstrap';
import { usePDF } from 'react-to-pdf';

import { Divider } from '@fluentui/react-components';

import Activity from '../../models/Activity';
import { Room } from '../../models/room/Room';
import RoomReport from '../../models/room/RoomReport';
import { toLocalDateString } from '../../services/DateHandler';
import RoomStore from '../../stores/RoomStore';
import ReportForm from './ReportForm';

type RoomReportModalProperties = {
    onHide: () => void;
    room: Room;
    store: RoomStore;
};

const RoomReportModal = ({ onHide, room, store }: RoomReportModalProperties) => {
    const [activities, setActivities] = useState<Activity[]>([]);
    const [report, setReport] = useState<RoomReport>(null);
    const [_, rerender] = useState<unknown>({});

    const dateEndRef = useRef<HTMLInputElement>();
    const dateStartRef = useRef<HTMLInputElement>();
    const activityIdRef = useRef<HTMLSelectElement>();

    const { toPDF, targetRef } = usePDF({
        filename: `${room.name}-report.pdf`,
        method: 'save',
        canvas: {
            mimeType: 'image/png',
            qualityRatio: 2
        },
        resolution: 7
    });

    useEffect(() => {
        store
            .getActivities(room.id)
            .then((response) => {
                if (((response as any).length ?? 0) > 0) {
                    setActivities(response as Activity[]);
                }
            })
    }, []);

    useEffect(() => {
        if (activities?.length > 0) {
            store
                .getReport({
                    activityId: Number(activityIdRef.current.value),
                    roomId: room.id,
                    dateEnd: dateEndRef.current.valueAsDate,
                    dateStart: dateStartRef.current.valueAsDate
                })
                .then((response) => {
                    if ((response as any).roomId === room.id) {
                        setReport(response as RoomReport);
                    }
                })
        }
    }, [_, activities]);

    return (
        <Modal className='w-100 h-100' show={true} onHide={onHide}>
            <Modal.Header closeButton>
                <Modal.Title>Room Report</Modal.Title>
            </Modal.Header>

            <div ref={targetRef}>
                <Modal.Body>
                    <>
                        <p className='fs-5 fw-bold text-center'>{room.name}</p>

                        <Divider />

                        📝
                        <br />
                        <p className='flexItemLarge'>{room.description}</p>

                        <Divider />

                        {activities?.length > 0 && (
                            <>
                                <div className='m-3'>
                                    <div className='d-flex justify-content-between align-items-center m-1 w-100'>
                                        <span className='fs-4'><strong>Filters</strong></span>

                                        <button
                                            type="button"
                                            className='bg-accent-primary-hoverable w-25 rounded-1'
                                            onClick={() => rerender({})}
                                        >
                                            ✅ Apply
                                        </button>
                                    </div>

                                    <div className='d-flex justify-content-between align-items-center row'>
                                        <div className="form-floating col-5">
                                            <input
                                                type="date"
                                                ref={dateStartRef}
                                                className="form-control"
                                                id="startDate"
                                                defaultValue={toLocalDateString(new Date(new Date().getFullYear(), new Date().getMonth(), 1))}
                                            />
                                            <label htmlFor="startDate">Start Date</label>
                                        </div>

                                        <div className="form-floating col-5">
                                            <input
                                                type="date"
                                                ref={dateEndRef}
                                                className="form-control"
                                                id="endDate"
                                                defaultValue={toLocalDateString(new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0))}
                                            />
                                            <label htmlFor="endDate">End Date</label>
                                        </div>

                                        <div className="form-floating col-12 mt-1">
                                            <select
                                                className="form-select"
                                                ref={activityIdRef}
                                                id="activity"
                                                defaultValue={activities?.[0]?.id || 0}
                                            >
                                                {activities?.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
                                            </select>
                                            <label htmlFor="activity">Activity</label>
                                        </div>
                                    </div>
                                </div>

                                <Divider />

                                {report && (
                                    <div className='m-3'>
                                        <ReportForm report={report} />
                                    </div>
                                ) || (
                                        <div className="text-center">
                                            <div className="spinner-border" role="status">
                                                <span className="visually-hidden">There is no report generated yet...</span>
                                            </div>
                                        </div>
                                    )}
                            </>
                        ) || (
                                <div className='m-3'>
                                    <p className='text-center'>There are no activities for this room yet... Cannot generate any report.</p>
                                </div>
                            )}

                    </>
                </Modal.Body>
            </div>

            <Modal.Footer className='w-100'>
                <button
                    className='bg-accent-primary-hoverable p-1 rounded-1 w-25'
                    onClick={onHide}
                >
                    ❌ Close
                </button>

                <button
                    className='bg-accent-primary-hoverable p-1 rounded-1 w-50'
                    onClick={() => toPDF()}
                >
                    📁 Download
                </button>
            </Modal.Footer>
        </Modal>
    );
};

export default RoomReportModal;
