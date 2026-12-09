// قرارداد مشترک IPC — session 22
/** @typedef {{id:number,name:string,age:number,email:string}} User */
/** @typedef {{ok:boolean,error?:string}} Result */

const Channels = {
  USER_LIST: "user:list",
  USER_GET: "user:get",
  USER_SAVE: "user:save",
  USER_DELETE: "user:delete",
};

module.exports = { Channels };
