let balance = 80000;

// let button = chakeBal;

// let button = "Deposit";
// let dip = 100

// let button = "withdraw";
// let wd = 10000


switch (button) {
    case "chakeBal":
        console.log("Your courent balance is ", balance);
        break;
    case "Deposit":
        console.log(`You deposit ${dip}. Your balancce after deposint become ${balance + dip} `);
        break;
    case "withdraw":

        (balance - wd > 0) ? console.log(`You withdraw ${wd}. Your balancce after deposint become ${balance - wd} `) : console.log("Insuficeant ball ");
        break;
    default:
        console.log("Please chose a valid option!")


}