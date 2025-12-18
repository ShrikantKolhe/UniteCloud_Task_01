import { defineStore } from "pinia";

export const useCompanyStore = defineStore("company", {
  state: () => ({
    companyDetails: {
      name: "",
      website: "",
      yourName: "",
      email: "",
      mobile: "",
      address: "",
      pan: "",
      tan: "",
      cin: "",
      gst: "",
      panDoc: null,
      tanDoc: null,
      cinDoc: null,
      gstDoc: null,
      cancelledCheque: null,
      registrationCertificate: null,
      managementAuthorization: null,
    },
    users: [],
  }),
  actions: {
    setCompanyDetails(details) {
      this.companyDetails = { ...this.companyDetails, ...details };
    },
    addUser(user) {
      this.users.push(user);
    },
    setUsers(users) {
      this.users = users;
    },
    resetAll() {
      this.companyDetails = {
        name: "",
        website: "",
        yourName: "",
        email: "",
        mobile: "",
        address: "",
        pan: "",
        tan: "",
        cin: "",
        gst: "",
        panDoc: null,
        tanDoc: null,
        cinDoc: null,
        gstDoc: null,
        cancelledCheque: null,
        registrationCertificate: null,
        managementAuthorization: null,
      };
      this.users = [];
    },
  },
});
