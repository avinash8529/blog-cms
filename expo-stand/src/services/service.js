import axios from "axios";

const API_URL = "https://localhost:7111/api"; // change to your backend URL

const tagService = {
    // CREATE
    create: async (api, data) => {
        const res = await axios.post(`${API_URL}${api}`, data);
        return res.data;
    },

    // GET ALL
    getAll: async (api) => {
        const res = await axios.get(`${API_URL}${api}`);
        return res.data;
    },

    // GET BY ID
    getById: async (id) => {
        const res = await axios.get(`${API_URL}${id}`);
        return res.data;
    },

    // UPDATE
    update: async (id, data) => {
        const res = await axios.put(`${API_URL}${id}`, data);
        return res.data;
    },

    // DELETE
    remove: async (id) => {
        const res = await axios.delete(`${API_URL}${id}`);
        return res.status === 204;
    },
    getBySlug: async (slug) => {
        debugger
        // call /Blog/slug/{slug}
        const res = await axios.get(`${API_URL}${slug}`);
        return res.data;
    },
};

export default tagService;
