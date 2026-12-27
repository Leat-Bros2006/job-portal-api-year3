import api from "./api";

export const getJobs = (params = {}) => api.get('/jobs/list.php', { params })
export const createJob = (jobData) => api.post('/jobs/create.php', jobData)
export const applyJob = (formData) => api.post('/applications/apply.php', formData)

export const getApplications = (params = {}) => (
    api.get('/applications/list.php', { params })
)

export const updateApplicationStatus = (application_id, status) => (
    api.post('/applications/update_status.php', { application_id, status })
)

export const updateJob = (jobData) => api.post('/jobs/update.php', jobData);

export const deleteJob = (id) => api.post('/jobs/delete.php', { id });