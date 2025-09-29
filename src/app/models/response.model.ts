export interface ResponseModel{
    success:Boolean;
    data?:any;
    count?:number;
    pagination?:Pagination;
    error?:string;
    token?:any;
}

export class Pagination{
    page!: number;
    offset!: number;
    limit!: number;
    totalRecords!: number;
    totalPage!: number;
}