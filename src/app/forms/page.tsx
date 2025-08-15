'use client';

import Breadcrumbs from "@/components/BreadCrumbs";
import Button from "@/components/Button";
import Checkbox from "@/components/HooksForm/CheckBox";
import DatePicker from "@/components/HooksForm/Datepicker";
import Form from "@/components/HooksForm/Form";
import Input from "@/components/HooksForm/Input";
import SelectField from "@/components/HooksForm/Select";

const jakartaCities = [
    { label: "Jakarta Pusat", value: "Jakarta Pusat" },
    { label: "Jakarta Utara", value: "Jakarta Utara" },
    { label: "Jakarta Selatan", value: "Jakarta Selatan" },
    { label: "Jakarta Timur", value: "Jakarta Timur" },
    { label: "Jakarta Barat", value: "Jakarta Barat" },
    { label: "Kepulauan Seribu", value: "Kepulauan Seribu" }
];

type ValuesSafe = {
    name?: string,
    age?: string,
    email?: string,
    city?: string,
    notifications?: boolean | string | null,
    messages?: boolean | string | null,
    rides?: boolean | string | null
    selects?: string[] | [],
    date?: string | null
}

const Forms = () => {
    const items: any = [
        { label: 'Forms', href: '#' }, // 'current: true' indicates the active item
    ];
    const values: ValuesSafe = {
        name: '',
        age: '',
        email: '',
        city: '',
        notifications: null,
        messages: null,
        rides: null,
        selects: [],
        date: null
    }
    const handleSubmit = (value: ValuesSafe) => {
        console.log(value)
    }
    const options = [{
        label: 'Android',
        value: 'android',
    }, {
        label: 'IOS',
        value: 'ios',
    }, {
        label: 'Black Berry',
        value: 'bb',
    }]
    return (
        <div className="h-screen">
            <div className="flex-1 flex gap-4 flex-col overflow-hidden">
                {/* <h2 className='text-black font-bold text-xl'>Form Controlled</h2> */}
                <Breadcrumbs items={items} />
            </div>
            <div className="flex gap-4 my-4">
                <div className="py-6 flex flex-col gap-4 flex-1">
                    <Form onSubmit={handleSubmit} defaultValues={values}>
                        <div className="flex relative flex-col gap-2 max-w-2xl lg:max-w-full p-6 shadow-lg border-t-3 border-cyan-500 rounded-md">
                            <h2 className='text-white absolute top-[-16px] left-6 w-[16rem] px-2 rounded-t-md font-bold bg-cyan-500 text-xl'>Form Controlled</h2>
                            <div>
                                <label className="text-black text-sm">Name <span className="text-red-500">*</span></label>
                                <Input className="text-gray-600 px-2" placeholder="Name" name="name" validation={['required']} />
                            </div>
                            <div>
                                <label className="text-black text-sm">Age <span className="text-red-500">*</span></label>
                                <Input className="text-gray-600 px-2" placeholder="Age" name="age" validation={['required']} />
                            </div>
                            <div>
                                <label className="text-black text-sm">Email <span className="text-red-500">*</span></label>
                                <Input className="text-gray-600 px-2" placeholder="Email" name="email" validation={['required']} />
                            </div>
                            <div>
                                <label className="text-black text-sm">Email <span className="text-red-500">*</span></label>
                                <DatePicker
                                    name="date"
                                    minDate={new Date()}
                                    className="text-red-400"
                                    placeholderText="Select Date"
                                    validation={['required']}
                                />
                            </div>
                            <div>
                                <label className="text-black text-sm">Region <span className="text-red-500">*</span></label>
                                <SelectField
                                    options={jakartaCities}
                                    name="city"
                                    validation={['required']}
                                />
                            </div>
                            <div className="flex flex-col py-4 border rounded-2xl px-4 gap-2">
                                <Checkbox
                                    size="sm"
                                    name="notifications"
                                    label="Push notifications"
                                    validation={['required']}
                                    description="Receive real-time updates on your device"
                                    info="You can change this anytime in settings"
                                    className="py-1"
                                />
                                <hr />
                                <Checkbox
                                    size="sm"
                                    name="messages"
                                    label="Push Messages"
                                    variant="switch"
                                    validation={['required']}
                                    description="Receive real-time updates on your device"
                                    info="You can change this anytime in settings"
                                    className="py-1"
                                />
                                <hr />
                                <Checkbox
                                    size="sm"
                                    name="rides"
                                    label="Push Callers"
                                    variant="card"
                                    validation={['required']}
                                    description="Receive real-time updates on your device"
                                    info="You can change this anytime in settings"
                                    className="py-1"
                                />
                            </div>
                            <div className="flex gap-2 py-4 justify-end">
                                <Button type="submit" size="md" variant="primary">Submit</Button>
                                <Button type="button" size="md" variant="danger">Cancel</Button>
                                <Button type="button" size="md" variant="warning">Reset</Button>
                            </div>
                        </div>
                    </Form>
                </div>
                <div className="py-6 flex flex-col gap-4 flex-1">
                    <Form onSubmit={handleSubmit} defaultValues={values}>
                        <div className="flex relative flex-col gap-2 max-w-2xl lg:max-w-full p-6 shadow-lg border-t-3 border-cyan-500 rounded-md">
                            <h2 className='text-white absolute top-[-16px] left-6 w-[16rem] px-2 rounded-t-md font-bold bg-cyan-500 text-xl'>Form Controlled</h2>
                            <div>
                                <label className="text-black text-sm">Name <span className="text-red-500">*</span></label>
                                <Input className="text-gray-600 px-2" placeholder="Name" name="name" validation={['required']} />
                            </div>
                            <div>
                                <label className="text-black text-sm">Age <span className="text-red-500">*</span></label>
                                <Input className="text-gray-600 px-2" placeholder="Age" name="age" validation={['required']} />
                            </div>
                            <div>
                                <label className="text-black text-sm">Email <span className="text-red-500">*</span></label>
                                <Input className="text-gray-600 px-2" placeholder="Email" name="email" validation={['required']} />
                            </div>
                            <div>
                                <label className="text-black text-sm">Region <span className="text-red-500">*</span></label>
                                <SelectField
                                    options={jakartaCities}
                                    name="city"
                                    validation={['required']}
                                />
                            </div>
                            <div className="flex flex-col py-4 border rounded-2xl px-4 gap-2">
                                <h2 className="text-gray-600 font-bold">Field Is Array Checkbox</h2>
                                {
                                    options?.map(({ label, value }, index) => {
                                        return (
                                            <Checkbox
                                                key={index}
                                                size="sm"
                                                isArrayField={true}
                                                name='selects'
                                                label={label}
                                                value={value}
                                                variant="card"
                                                validation={['required']}
                                                description="Receive real-time updates on your device"
                                                info="You can change this anytime in settings"
                                                className="py-1"
                                            />
                                        )
                                    })
                                }
                            </div>
                            <div className="flex gap-2 py-4 justify-end">
                                <Button type="submit" size="md" variant="primary">Submit</Button>
                                <Button type="button" size="md" variant="danger">Cancel</Button>
                                <Button type="button" size="md" variant="warning">Reset</Button>
                            </div>
                        </div>
                    </Form>
                </div>
            </div>
        </div>
    )
}

export default Forms;