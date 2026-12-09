// مين يقدر يشوف البوست
export var availabilityenum;
(function (availabilityenum) {
    availabilityenum[availabilityenum["public"] = 0] = "public";
    availabilityenum[availabilityenum["friends"] = 1] = "friends";
    availabilityenum[availabilityenum["onlyme"] = 2] = "onlyme";
})(availabilityenum || (availabilityenum = {}));
// أنواع الريأكت (هنستخدمها في البوست والكومنت)
export var reactionenum;
(function (reactionenum) {
    reactionenum[reactionenum["like"] = 0] = "like";
    reactionenum[reactionenum["love"] = 1] = "love";
    reactionenum[reactionenum["haha"] = 2] = "haha";
    reactionenum[reactionenum["wow"] = 3] = "wow";
    reactionenum[reactionenum["sad"] = 4] = "sad";
    reactionenum[reactionenum["angry"] = 5] = "angry";
})(reactionenum || (reactionenum = {}));
// التعديل بيقبل نفس الحقول، وكلها اختيارية
