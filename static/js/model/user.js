export class User {
    constructor({
        uuid = "",
        name = "",
        email = "",
        departmentName = "",
        icon = "",
        isSupporter = false,
        isAdmin = false,
        lineID = "",
        lastLoggedInAt = "",
    } = {}) {
        this.uuid = uuid;
        this.name = name;
        this.email = email;
        this.departmentName = departmentName;
        this.icon = icon;
        this.isSupporter = isSupporter;
        this.isAdmin = isAdmin;
        this.lineID = lineID;
        this.lastLoggedInAt = lastLoggedInAt;
    }

    static fromJSON(dto) {
        if (!dto) return new User();
        return new User({
            uuid: dto.uuid ?? "",
            name: dto.name ?? "",
            email: dto.email ?? "",
            departmentName: dto.departmentName ?? "",
            icon: dto.icon ?? "",
            isSupporter: Boolean(dto.isSupporter),
            isAdmin: Boolean(dto.isAdmin),
            lineID: dto.lineID ?? "",
            lastLoggedInAt: dto.lastLoggedInAt ?? "",
        });
    }
}
