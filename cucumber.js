module.exports = {
    default: { 
        require: ["step-definitions/login.spec.ts"],

        requireModule: ["ts-node/register"],
        paths: ["features/login.feature"], 
        format: ["progress"] 
}
};