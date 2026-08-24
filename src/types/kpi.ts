export type KpiCategory={id:string;code:string;name:string};
export type KpiItem={id:string;organizationId:string;categoryCode:string;code:string;name:string;unit:string;cycle:"Năm học"|"Học kỳ";target:string;currentValue?:string;progress?:number;status?:"ON_TRACK"|"AT_RISK"|"NOT_STARTED"|"COMPLETED"};
