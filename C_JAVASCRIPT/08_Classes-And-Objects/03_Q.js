//1
//You are creating a website for your college. Create a class User with 2 properties, name & email. It also has a method called viewData( ) that allows user to view website data.

let Data="Secret Information";
class User{
    constructor(name,email){
        this.name=name;
        this.email=email;
    }
    viewData(){
        console.log("Data = ",Data);
    }
}

let student1=new User("pyush karalia","pyushKaralia@gmail.com");

//2
//Create a new class called Admin which inherits from User. Add a new method called editData to Admin that allows it to edit website data.

class Admin extends User{
    constructor(name,email){
        super(name,email);
    }
    editData(){
        Data="Information beyond Multiverse";
    }
}
let admin1=new Admin("Director","director@gmain.com");