// Body verilerini kontrol etmek için oluşturulan fonksiyonlar

export const resetPassValidate = (body): string => {
    if(body===undefined || body.email===undefined){
        return "notVerified";
    }
};

export const todoValidate = (body): string => {
    if(body===undefined || body.mission===undefined || body.date===undefined){
        return "notVerified";
    }
};

export const signupValidate = (body): string => {
    if(body===undefined || body.username===undefined || body.password===undefined || body.email===undefined){
        return "notVerified";
    }
};

export const loginValidate = (body): string => {
    if(body===undefined || body.username===undefined || body.password===undefined){
        return "notVerified";
    }
};

export const userUpdateValidate = (body): string => {
    if(body===undefined || body.username===undefined || body.role===undefined || body.email===undefined){
        return "notVerified";
    }
};

export const refreshValidate = (body): string => {
    if(body===undefined || body.refreshToken===undefined){
        return "notVerified";
    }
};
